export const typeDefs = `#graphql
  type User {
    id: ID!
    username: String!
    email: String!
  }

  type Product {
    id: ID!
    name: String!
    description: String
    price: Float!
    stock: Int!
  }

  type Order {
    id: ID!
    user: User!
    product: Product!
    quantity: Int!
    total: Float!
    status: String!
  }

  type Query {
    users: [User!]!
    products(limit: Int, offset: Int): [Product!]!
    orders: [Order!]!
    order(id: ID!): Order
  }

  type Mutation {
    createOrder(userId: ID!, productId: ID!, quantity: Int!): Order!
    updateOrderStatus(id: ID!, status: String!): Order!
    login(username: String!, password: String!): String!
  }

  type Subscription {
    orderStatusUpdated(orderId: ID!): Order!
  }
`;