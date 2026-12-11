import express from 'express';

// Kept separate from index.ts so tests can import the app without opening a port.
export const app = express();
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ ok: true });
});
