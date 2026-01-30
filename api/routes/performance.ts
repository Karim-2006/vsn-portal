import { Router } from 'express';
import { addPerformance, getPerformance } from '../controllers/performanceController.js';
import { authenticateToken, requireRole } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { addPerformanceSchema, getPerformanceSchema } from '../schemas/performance.js';

const router = Router();

router.use(authenticateToken);

router.post('/', requireRole('ADMIN'), validate(addPerformanceSchema), addPerformance);
router.get('/', validate(getPerformanceSchema), getPerformance);

export default router;