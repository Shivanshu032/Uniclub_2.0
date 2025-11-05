const express = require('express');
const router = express.Router();
const {
  getClubs,
  getClubById,
  createClub,
  updateClub,
  deleteClub,
  joinClub,
  leaveClub,
  getClubMembers
} = require('../controllers/clubController');
const { protect, authorize } = require('../middleware/auth');

// Public routes
router.get('/', getClubs);
router.get('/:id', getClubById);

// Protected routes
router.post('/', protect, authorize('admin'), createClub);
router.put('/:id', protect, authorize('admin', 'organizer'), updateClub);
router.delete('/:id', protect, authorize('admin'), deleteClub);
router.post('/:id/join', protect, joinClub);
router.post('/:id/leave', protect, leaveClub);
router.get('/:id/members', protect, getClubMembers);

module.exports = router;
