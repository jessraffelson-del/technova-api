# TechNova GraphQL API

A production-ready GraphQL API built with Apollo Server 5, demonstrating REST-to-GraphQL migration for an e-commerce platform.

## Features

- GraphQL schema with queries, mutations, and subscriptions for Users, Products, and Orders
- JWT-based authentication protecting mutations
- Real-time order status updates via WebSocket subscriptions
- REST endpoints wrapped inside GraphQL resolvers (hybrid architecture)
- In-memory caching with TTL for REST endpoint responses
- Pagination support on product queries
- Jest test suite covering REST endpoints

## Tech Stack

- Apollo Server 5
- Node.js (ES Modules)
- Express
- graphql-ws (WebSocket subscriptions)
- jsonwebtoken
- Jest

## Getting Started

### Prerequisites
- Node.js v18+
- npm

### Installation

```bash
git clone https://github.com/jessraffelson-del/technova-api.git
cd technova-api
npm install
```

### Environment Variables

Create a `.env` file in the root directory:

JWT_SECRET=your-secret-key

PORT=4000

### Running the Server

```bash
npm start
```

Server runs at `http://localhost:4000/graphql`
Subscriptions available at `ws://localhost:4000/graphql`

## REST Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/users | Get all users |
| GET | /api/users/:id | Get user by ID |
| GET | /api/products | Get all products |
| GET | /api/products/:id | Get product by ID |
| GET | /api/orders | Get all orders |
| GET | /api/orders/:id | Get order by ID |

## GraphQL Operations

### Queries

```graphql
query {
  products(limit: 2, offset: 0) {
    id
    name
    price
    stock
  }
}

query {
  orders {
    id
    status
    total
    user { username email }
    product { name price }
  }
}
```

### Mutations

```graphql
# Login (returns JWT token)
mutation {
  login(username: "jsmith", password: "hashed_pw_1")
}

# Create order (requires Authorization header)
mutation {
  createOrder(userId: "1", productId: "2", quantity: 1) {
    id
    status
    total
  }
}
```

### Subscriptions

```graphql
subscription {
  orderStatusUpdated(orderId: "1") {
    id
    status
  }
}
```

## Testing

```bash
npm test
```

## Architecture

This API demonstrates a hybrid REST-to-GraphQL migration pattern:

1. REST endpoints serve data at `/api/*`
2. GraphQL resolvers fetch from REST endpoints internally
3. Clients interact only with the GraphQL layer
4. The migration path allows existing REST clients to continue working while new clients use GraphQL

## Deployment

Deployed on Render: https://technova-api-eoat.onrender.com/graphql