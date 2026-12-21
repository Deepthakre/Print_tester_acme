import express from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const router = express.Router();
const here = path.dirname(fileURLToPath(import.meta.url));
const keyPath = path.resolve(here, '../certificates/private-key.pem');

router.post('/sign', express.text({ type: 'text/plain', limit: '256kb' }), (req, res) => {
  try {
    if (!fs.existsSync(keyPath)) {
      return res.status(503).type('text/plain').send('Signing key is not installed. See README.');
    }
    if (typeof req.body !== 'string' || req.body.length === 0) {
      return res.status(400).type('text/plain').send('Empty signing payload.');
    }
    const privateKey = fs.readFileSync(keyPath, 'utf8');
    const signature = crypto.sign('RSA-SHA512', Buffer.from(req.body, 'utf8'), privateKey);
    return res.type('text/plain').send(signature.toString('base64'));
  } catch {
    return res.status(500).type('text/plain').send('Could not sign print request.');
  }
});

export default router;
