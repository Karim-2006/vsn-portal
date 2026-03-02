import { Router } from 'express';
import { searchContent } from '../controllers/searchController.js';

const router = Router();

// Public search endpoint
router.get('/', searchContent);

export default router;
