import { Router } from 'express';
import { 
    saveFormImport, 
    getFormImports, 
    toggleFormVisibility, 
    deleteFormImport,
    getPublicForms
} from '../controllers/formController.js';
import { authenticateToken, requireRole } from '../middleware/auth.js';

const router = Router();

// Public route
router.get('/public', getPublicForms);

// Admin routes
router.use(authenticateToken);
router.use(requireRole('ADMIN'));

router.get('/', getFormImports);
router.post('/', saveFormImport);
router.patch('/:id/visibility', toggleFormVisibility);
router.delete('/:id', deleteFormImport);

export default router;
