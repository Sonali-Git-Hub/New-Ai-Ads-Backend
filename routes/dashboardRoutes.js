import express from 'express';
import { verifyToken } from '../middleware/authorization.js';

const router = express.Router();

// Placeholder for dashboard routes to prevent 404s
router.get('/stats', verifyToken, (req, res) => {
  res.json({ success: true, stats: {} });
});

export default router;
