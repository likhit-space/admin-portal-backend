import express from 'express';
import { query } from './infra/db/query.js';

export function createApp() {
  const app = express();

  app.get('/health', async (_req, res) => {
    try {
      await query('SELECT 1');
      res.json({
        status: 'ok',
        database: 'connected',
      });
    } catch {
      res.status(500).json({
        status: 'error',
        database: 'disconnected',
      });
    }
  });

  return app;
}
