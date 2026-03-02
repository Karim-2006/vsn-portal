import { Router } from 'express';
import { 
  markAttendance, 
  getAttendance, 
  searchStudentsForAttendance 
} from '../controllers/attendanceController.js';
import { authenticateToken, requireRole } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { 
  markAttendanceSchema, 
  getAttendanceSchema, 
  searchStudentsForAttendanceSchema 
} from '../schemas/attendance.js';

const router = Router();

router.use(authenticateToken);

router.post('/', requireRole('ADMIN'), validate(markAttendanceSchema), markAttendance);
router.get('/', validate(getAttendanceSchema), getAttendance); // Logic in controller or separate middleware could restrict students to only see their own
router.get('/search-students', requireRole('ADMIN'), validate(searchStudentsForAttendanceSchema), searchStudentsForAttendance);

export default router;