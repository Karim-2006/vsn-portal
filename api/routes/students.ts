import { Router } from 'express';
import { getAllStudents, getStudentById, updateStudent, deleteStudent } from '../controllers/studentController.js';
import { authenticateToken, requireRole } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { updateStudentSchema } from '../schemas/student.js';

const router = Router();

router.use(authenticateToken);

router.get('/', requireRole('ADMIN'), getAllStudents);
router.get('/:id', requireRole('ADMIN'), getStudentById);
router.put('/:id', requireRole('ADMIN'), validate(updateStudentSchema), updateStudent);
router.delete('/:id', requireRole('ADMIN'), deleteStudent);

export default router;