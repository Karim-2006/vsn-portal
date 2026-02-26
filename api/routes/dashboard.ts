import { Router } from 'express';
import { getDashboardStats, getRecentActivity, getPerformanceOverview } from '../controllers/dashboardController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = Router();

router.use(authenticateToken);

router.get('/stats', getDashboardStats);
router.get('/activity', getRecentActivity);
router.get('/performance', getPerformanceOverview);

export default router;
