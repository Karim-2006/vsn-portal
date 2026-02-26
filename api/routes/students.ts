import { Router } from 'express';
import { getAllStudents, getStudentById, createStudent, updateStudent, deleteStudent, bulkImportStudents } from '../controllers/studentController.js';
import { authenticateToken, requireRole } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { createStudentSchema, updateStudentSchema } from '../schemas/student.js';

const router = Router();

router.use(authenticateToken);

router.post('/import', requireRole('ADMIN'), bulkImportStudents);
router.get('/', requireRole('ADMIN'), getAllStudents);
router.get('/:id', requireRole('ADMIN'), getStudentById);
router.post('/', requireRole('ADMIN'), validate(createStudentSchema), createStudent);
router.put('/:id', requireRole('ADMIN'), validate(updateStudentSchema), updateStudent);
router.delete('/:id', requireRole('ADMIN'), deleteStudent);

export default router;