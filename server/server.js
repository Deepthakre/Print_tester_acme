import express from 'express';
import cors from 'cors';
import printerSigning from './routes/printerSigning.js';

const app = express();
const allowedOrigins = new Set([
  'http://127.0.0.1:5173',
  'http://localhost:5173',
]);

app.use(cors({
  origin(origin, callback) {
    // Requests without Origin are rejected except local health checks.
    if (!origin || allowedOrigins.has(origin)) return callback(null, true);
    return callback(new Error('Origin not allowed'));
  },
  methods: ['POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type'],
}));

app.get('/health', (_req, res) => res.json({ ok: true, service: 'TSC local signing service' }));
app.use('/api/printer', printerSigning);

app.listen(3001, '127.0.0.1', () => {
  console.log('Local printer signing service: http://127.0.0.1:3001');
});
