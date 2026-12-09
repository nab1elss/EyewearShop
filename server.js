import path from 'path';
import { fileURLToPath } from 'url';
import express from 'express';
import apiApp from './backend/server.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, 'public');

const app = express();

// Mount backend API routes
app.use(apiApp);

// Serve built React frontend static assets
app.use(express.static(publicDir));

// SPA fallback for React Router
app.get('/{*splat}', (_req, res) => {
  res.sendFile(path.join(publicDir, 'index.html'));
});

export default app;
