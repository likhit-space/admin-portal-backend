import { createServer } from 'node:http';
import { createApp } from './app.js';

export function startServer(port: number) {
  const app = createApp();
  const server = createServer(app);

  server.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });

  return server;
}
