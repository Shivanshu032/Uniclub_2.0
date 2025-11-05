const express = require('express');
const router = express.Router();
const {
  getAnnouncements,
  getAnnouncementById,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
  getAnnouncementsByClub
} = require('../controllers/announcementController');
const { protect, authorize } = require('../middleware/auth');

// Public routes
router.get('/', getAnnouncements);
router.get('/:id', getAnnouncementById);
router.get('/club/:clubId', getAnnouncementsByClub);

// Protected routes
router.post('/', protect, authorize('admin', 'organizer'), createAnnouncement);
router.put('/:id', protect, authorize('admin', 'organizer'), updateAnnouncement);
router.delete('/:id', protect, authorize('admin', 'organizer'), deleteAnnouncement);

module.exports = router;
