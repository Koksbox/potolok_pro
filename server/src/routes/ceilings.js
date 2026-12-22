import { Router } from 'express';
import CeilingType from '../models/CeilingType.js';

const router = Router();

router.get('/', async (_req, res) => {
  const items = await CeilingType.find().sort({ order: 1 }).lean();
  res.json(items);
});

export default router;
