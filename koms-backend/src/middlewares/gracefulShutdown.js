import { createServer } from 'node:http';

export default function attachGracefulShutdown(server, { timeout = 10000, onShutdown } = {}) {
  const connections = new Set();

  server.on('connection', (conn) => {
    connections.add(conn);
    conn.on('close', () => connections.delete(conn));
  });

  async function shutdown(signal) {
    console.log(`\n${signal} received — shutting down gracefully`);

    if (onShutdown) {
      try { await onShutdown(); } catch (err) { console.error('Shutdown hook error:', err); }
    }

    server.close(() => {
      console.log('All connections closed');
      process.exit(0);
    });

    setTimeout(() => {
      console.warn(`Forcing shutdown after ${timeout}ms`);
      connections.forEach((conn) => conn.destroy());
      process.exit(1);
    }, timeout);
  }

  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));

  return server;
}
