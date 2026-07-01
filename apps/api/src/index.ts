import { createApp } from './app.js';
import { config } from './config/env.js';
import { disconnectDb } from './config/database.js';

const app = createApp();

const server = app.listen(config.port, () => {
  console.log(`[api] listening on http://localhost:${config.port}`);
});

async function shutdown() {
  console.log('[api] shutting down...');
  server.close();
  await disconnectDb();
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
