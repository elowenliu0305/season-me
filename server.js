import 'dotenv/config';
import express from 'express';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Vercel-style API handlers
import pipelineHandler from './api/pipeline.js';
import communityPostsHandler from './api/community-posts.js';
import communityReactionsHandler from './api/community-reactions.js';
import uploadCardHandler from './api/upload-card.js';

const app = express();

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

/* ---------- API routes ---------- */
// Wrap Vercel handlers so errors don't crash the server
function wrap(handler) {
  return async (req, res, next) => {
    try {
      await handler(req, res);
    } catch (err) {
      console.error('Unhandled API error:', err);
      if (!res.headersSent) {
        res.status(500).json({ ok: false, error: err.message });
      }
    }
  };
}

app.post('/api/pipeline', wrap(pipelineHandler));
app.all('/api/community-posts', wrap(communityPostsHandler));
app.post('/api/community-reactions', wrap(communityReactionsHandler));
app.post('/api/upload-card', wrap(uploadCardHandler));

/* ---------- Static files ---------- */
app.use(express.static(__dirname, {
  maxAge: '1h',
  setHeaders(res, path) {
    if (path.endsWith('.html')) {
      res.setHeader('Cache-Control', 'no-cache');
    }
    if (path.endsWith('.js') || path.endsWith('.css')) {
      res.setHeader('Cache-Control', 'public, max-age=3600');
    }
  },
}));

// SPA fallback
app.get('*', (req, res) => {
  res.sendFile(join(__dirname, 'index.html'));
});

const PORT = process.env.PORT || 4175;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Season Me server running on http://0.0.0.0:${PORT}`);
});
