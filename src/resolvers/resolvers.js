const cache = new Map();
const CACHE_TTL = 60000;

function getCached(key) {
  const entry = cache.get(key);
  if (!entry) return null;
  if (Date.now() - entry.timestamp > CACHE_TTL) {
    cache.delete(key);
    return null;
  }
  return entry.data;
}

function setCached(key, data) {
  cache.set(key, { data, timestamp: Date.now() });
}
import { users, products, orders } from '../data/db.js';
import { pubsub } from '../index.js';
import { verifyToken } from '../auth.js';

export const resolvers = {
  Query: {
  users: async () => {
    const res = await fetch('http://localhost:4000/api/users');
    return res.json();
  },
  products: async (_, { limit = 10, offset = 0 }) => {
  const cached = getCached('products');
  const data = cached || await (async () => {
    const res = await fetch('http://localhost:4000/api/products');
    const d = await res.json();
    setCached('products', d);
    return d;
  })();
  return data.slice(offset, offset + limit);
},
  orders: async () => {
    const res = await fetch('http://localhost:4000/api/orders');
    return res.json();
  },
  order: async (_, { id }) => {
    const res = await fetch(`http://localhost:4000/api/orders/${id}`);
    return res.json();
  }
},

  Order: {
    user: (order) => users.find(u => u.id === order.userId),
    product: (order) => products.find(p => p.id === order.productId)
  },

  Mutation: {
    createOrder: (_, { userId, productId, quantity }, context) => {
      if (!context.user) throw new Error('Authentication required');
      const product = products.find(p => p.id === productId);
      if (!product) throw new Error('Product not found');
      if (product.stock < quantity) throw new Error('Insufficient stock');
      const newOrder = {
        id: String(orders.length + 1),
        userId,
        productId,
        quantity,
        total: product.price * quantity,
        status: 'PENDING'
      };
      orders.push(newOrder);
      product.stock -= quantity;
      return newOrder;
    },

    updateOrderStatus: (_, { id, status }, context) => {
      if (!context.user) throw new Error('Authentication required');
      const order = orders.find(o => o.id === id);
      if (!order) throw new Error('Order not found');
      order.status = status;
      pubsub.publish('ORDER_STATUS_UPDATED', { orderStatusUpdated: order });
      return order;
    },

    login: async (_, { username, password }) => {
      const user = users.find(u => u.username === username);
      if (!user || user.password !== password) throw new Error('Invalid credentials');
      const { generateToken } = await import('../auth.js');
      return generateToken(user);
    }
  },

  Subscription: {
    orderStatusUpdated: {
      subscribe: (_, { orderId }) => {
        return pubsub.asyncIterableIterator('ORDER_STATUS_UPDATED');
      }
    }
  }
};