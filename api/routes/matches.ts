import express from 'express';
import { 
  getAllMatches, 
  getMatchById, 
  createMatch, 
  updateMatch, 
  deleteMatch,
  addPlayerToSquad,
  recordBall
} from '../controllers/matchController.js';
import { validate } from '../middleware/validate.js';
import { authenticateToken, authorize } from '../middleware/auth.js';
import { createMatchSchema, updateMatchSchema, addSquadSchema, recordBallSchema } from '../schemas/match.js';

const router = express.Router();

// Public routes (or maybe authenticated only?)
router.get('/', authenticateToken, getAllMatches);
router.get('/:id', authenticateToken, getMatchById);

// Admin only routes
router.post('/', authenticateToken, authorize(['ADMIN']), validate(createMatchSchema), createMatch);
router.patch('/:id', authenticateToken, authorize(['ADMIN', 'SCORER']), validate(updateMatchSchema), updateMatch);
router.delete('/:id', authenticateToken, authorize(['ADMIN']), deleteMatch);

router.post('/:id/squad', authenticateToken, authorize(['ADMIN', 'SCORER']), validate(addSquadSchema), addPlayerToSquad);
router.post('/:id/ball', authenticateToken, authorize(['ADMIN', 'SCORER']), validate(recordBallSchema), recordBall);

export default router;
