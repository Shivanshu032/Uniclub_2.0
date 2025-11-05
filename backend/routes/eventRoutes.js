const express = require('express');
const router = express.Router();
const {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
  registerForEvent,
  cancelRegistration,
  getMyRegistrations
} = require('../controllers/eventController');
const { protect, authorize } = require('../middleware/auth');

// Public routes
router.get('/', getEvents);
router.get('/:id', getEventById);

// Protected routes
router.post('/', protect, authorize('admin', 'organizer'), createEvent);
router.put('/:id', protect, authorize('admin', 'organizer'), updateEvent);
router.delete('/:id', protect, authorize('admin', 'organizer'), deleteEvent);
router.post('/:id/register', protect, registerForEvent);
router.delete('/:id/register', protect, cancelRegistration);
router.get('/user/my-registrations', protect, getMyRegistrations);

module.exports = router;
