const Event = require('../models/Event');
const EventRegistration = require('../models/EventRegistration');
const User = require('../models/User');
const Club = require('../models/Club');
const { sendEmail, emailTemplates } = require('../utils/email');

// @desc    Get all events
// @route   GET /api/events
// @access  Public
const getEvents = async (req, res) => {
  try {
    const { 
      status, 
      category, 
      club, 
      search, 
      sortBy = 'eventDate',
      page = 1, 
      limit = 10 
    } = req.query;

    let query = {};

    if (status) query.status = status;
    if (category) query.category = category;
    if (club) query.club = club;
    
    if (search) {
      query.$text = { $search: search };
    }

    const events = await Event.find(query)
      .populate('club', 'name logo')
      .populate('organizer', 'firstName lastName')
      .sort({ [sortBy]: 1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const count = await Event.countDocuments(query);

    res.json({
      events,
      totalPages: Math.ceil(count / limit),
      currentPage: parseInt(page),
      total: count
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get single event
// @route   GET /api/events/:id
// @access  Public
const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id)
      .populate('club', 'name logo description')
      .populate('organizer', 'firstName lastName email')
      .populate('registeredMembers', 'firstName lastName email');

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    res.json(event);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Create new event
// @route   POST /api/events
// @access  Private (Admin/Organizer)
const createEvent = async (req, res) => {
  try {
    const {
      title,
      description,
      club,
      eventDate,
      eventTime,
      location,
      capacity,
      registrationDeadline,
      image,
      category,
      tags
    } = req.body;

    const event = await Event.create({
      title,
      description,
      club,
      organizer: req.user._id,
      eventDate,
      eventTime,
      location,
      capacity,
      registrationDeadline,
      image,
      category,
      tags
    });

    const populatedEvent = await Event.findById(event._id)
      .populate('club', 'name')
      .populate('organizer', 'firstName lastName');

    // Send email notification to all club members
    try {
      const clubData = await Club.findById(club).populate('members', 'email firstName');
      
      if (clubData && clubData.members.length > 0) {
        const emails = clubData.members.map(member => member.email);
        
        await sendEmail({
          to: emails.join(','),
          subject: `New Event: ${title}`,
          html: emailTemplates.eventCreated(populatedEvent)
        });
      }
    } catch (emailError) {
      console.error('Email sending failed:', emailError);
      // Don't fail the request if email fails
    }

    res.status(201).json(populatedEvent);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Update event
// @route   PUT /api/events/:id
// @access  Private (Admin/Organizer)
const updateEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    // Check if user is organizer or admin
    if (event.organizer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to update this event' });
    }

    const updatedEvent = await Event.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('club', 'name logo')
     .populate('organizer', 'firstName lastName');

    res.json(updatedEvent);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Delete event
// @route   DELETE /api/events/:id
// @access  Private (Admin/Organizer)
const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    // Check if user is organizer or admin
    if (event.organizer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this event' });
    }

    await Event.findByIdAndDelete(req.params.id);
    await EventRegistration.deleteMany({ event: req.params.id });

    res.json({ message: 'Event deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Register for event
// @route   POST /api/events/:id/register
// @access  Private
const registerForEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    // Check if registration deadline passed
    if (event.registrationDeadline && new Date() > new Date(event.registrationDeadline)) {
      return res.status(400).json({ message: 'Registration deadline has passed' });
    }

    // Check capacity
    if (event.capacity > 0 && event.registeredMembers.length >= event.capacity) {
      return res.status(400).json({ message: 'Event is full' });
    }

    // Check if already registered
    const existingRegistration = await EventRegistration.findOne({
      event: req.params.id,
      user: req.user._id
    });

    if (existingRegistration) {
      return res.status(400).json({ message: 'Already registered for this event' });
    }

    // Create registration
    await EventRegistration.create({
      event: req.params.id,
      user: req.user._id
    });

    // Add to event's registered members
    event.registeredMembers.push(req.user._id);
    await event.save();

    // Send confirmation email
    try {
      await sendEmail({
        to: req.user.email,
        subject: `Registration Confirmed: ${event.title}`,
        html: emailTemplates.registrationConfirmation(event, `${req.user.firstName} ${req.user.lastName}`)
      });
    } catch (emailError) {
      console.error('Email sending failed:', emailError);
    }

    res.json({ message: 'Successfully registered for event' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Cancel event registration
// @route   DELETE /api/events/:id/register
// @access  Private
const cancelRegistration = async (req, res) => {
  try {
    const registration = await EventRegistration.findOneAndDelete({
      event: req.params.id,
      user: req.user._id
    });

    if (!registration) {
      return res.status(404).json({ message: 'Registration not found' });
    }

    // Remove from event's registered members
    await Event.findByIdAndUpdate(req.params.id, {
      $pull: { registeredMembers: req.user._id }
    });

    res.json({ message: 'Registration cancelled successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get user's registered events
// @route   GET /api/events/my-registrations
// @access  Private
const getMyRegistrations = async (req, res) => {
  try {
    const registrations = await EventRegistration.find({ user: req.user._id })
      .populate({
        path: 'event',
        populate: { path: 'club', select: 'name logo' }
      })
      .sort({ registrationDate: -1 });

    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
  registerForEvent,
  cancelRegistration,
  getMyRegistrations
};
