import { Router } from 'express';
import { markAttendance, getAttendance } from '../controllers/attendanceController.js';
import { authenticateToken, requireRole } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { markAttendanceSchema, getAttendanceSchema } from '../schemas/attendance.js';

const router = Router();

router.use(authenticateToken);

router.post('/', requireRole('ADMIN'), validate(markAttendanceSchema), markAttendance);
router.get('/', validate(getAttendanceSchema), getAttendance); // Logic in controller or separate middleware could restrict students to only see their own

export default router;