import { createClient } from 'graphql-ws';
import { WebSocket } from 'ws';

const client = createClient({
  url: 'ws://localhost:4000/graphql',
  webSocketImpl: WebSocket
});

const unsubscribe = client.subscribe(
  {
    query: `subscription {
      orderStatusUpdated(orderId: "1") {
        id
        status
      }
    }`
  },
  {
    next: (data) => console.log('Received:', JSON.stringify(data)),
    error: (err) => console.error('Error:', err),
    complete: () => console.log('Complete')
  }
);

console.log('Listening for order status updates...');
setTimeout(() => unsubscribe(), 30000);