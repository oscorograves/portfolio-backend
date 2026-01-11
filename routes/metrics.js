import express from 'express';
import { getMetrics, getMetricsByChannel } from '../controllers/metricsController.js';

const router = express.Router();

// GET /api/metrics - Get all metrics
router.get('/', getMetrics);

// GET /api/metrics/:channel - Get metrics filtered by channel
router.get('/:channel', getMetricsByChannel);

export default router;
