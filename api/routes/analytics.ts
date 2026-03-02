
import { Router } from 'express';
import { getTournamentSummary, getTeamStandings, getTopPerformers } from '../controllers/analyticsController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = Router();

// Publicly accessible for now, or protected if needed. 
// Assuming reports are for admins/scorers, but some might be public.
// Let's protect them for now as it's under "Admin > Reports".
router.use(authenticateToken);

router.get('/summary', getTournamentSummary);
router.get('/standings', getTeamStandings);
router.get('/performers', getTopPerformers);

export default router;
