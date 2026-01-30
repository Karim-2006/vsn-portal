import { Router } from 'express';
import { createAnnouncement, getAnnouncements, updateAnnouncement, deleteAnnouncement } from '../controllers/announcementController.js';
import { authenticateToken, requireRole } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { createAnnouncementSchema, updateAnnouncementSchema } from '../schemas/announcement.js';

const router = Router();

router.use(authenticateToken);

router.get('/', getAnnouncements);
router.post('/', requireRole('ADMIN'), validate(createAnnouncementSchema), createAnnouncement);
router.put('/:id', requireRole('ADMIN'), validate(updateAnnouncementSchema), updateAnnouncement);
router.delete('/:id', requireRole('ADMIN'), deleteAnnouncement);

export default router;