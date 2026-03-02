
import express from 'express';
import { 
  getTopBatsmen, 
  getTopBowlers, 
  getPublicMatches, 
  getPublicMatchById 
} from '../controllers/publicController.js';

const router = express.Router();

// Stats Routes
router.get('/stats/batting', getTopBatsmen);
router.get('/stats/bowling', getTopBowlers);

// Match Routes
router.get('/matches', getPublicMatches);
router.get('/matches/:id', getPublicMatchById);

export default router;
