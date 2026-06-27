export const users = [
  { id: "1", username: "jsmith", email: "jsmith@email.com", password: "hashed_pw_1" },
  { id: "2", username: "ajohnson", email: "ajohnson@email.com", password: "hashed_pw_2" }
];

export const products = [
  { id: "1", name: "Wireless Headphones", description: "Noise cancelling over-ear headphones", price: 99.99, stock: 50 },
  { id: "2", name: "Mechanical Keyboard", description: "Compact TKL mechanical keyboard", price: 129.99, stock: 30 },
  { id: "3", name: "USB-C Hub", description: "7-in-1 USB-C hub with HDMI and ethernet", price: 49.99, stock: 100 }
];

export const orders = [
  { id: "1", userId: "1", productId: "2", quantity: 1, total: 129.99, status: "PENDING" },
  { id: "2", userId: "2", productId: "1", quantity: 2, total: 199.98, status: "SHIPPED" }
];