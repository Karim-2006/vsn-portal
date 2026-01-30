import { Router } from 'express';
import { register, login } from '../controllers/authController.js';
import { validate } from '../middleware/validate.js';
import { loginSchema } from '../schemas/auth.js';

const router = Router();

router.post('/register', register);
router.post('/login', validate(loginSchema), login);

export default router;