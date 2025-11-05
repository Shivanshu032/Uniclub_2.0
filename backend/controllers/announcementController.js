const Announcement = require('../models/Announcement');
const Club = require('../models/Club');
const { sendEmail, emailTemplates } = require('../utils/email');

// @desc    Get all announcements
// @route   GET /api/announcements
// @access  Public
const getAnnouncements = async (req, res) => {
  try {
    const { club, priority, type, page = 1, limit = 10 } = req.query;

    let query = { isActive: true };

    if (club) query.club = club;
    if (priority) query.priority = priority;
    if (type) query.type = type;

    // Filter out expired announcements
    query.$or = [
      { expiryDate: { $exists: false } },
      { expiryDate: null },
      { expiryDate: { $gte: new Date() } }
    ];

    const announcements = await Announcement.find(query)
      .populate('club', 'name logo')
      .populate('author', 'firstName lastName')
      .sort({ priority: -1, createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const count = await Announcement.countDocuments(query);

    res.json({
      announcements,
      totalPages: Math.ceil(count / limit),
      currentPage: parseInt(page),
      total: count
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get single announcement
// @route   GET /api/announcements/:id
// @access  Public
const getAnnouncementById = async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id)
      .populate('club', 'name logo description')
      .populate('author', 'firstName lastName email');

    if (!announcement) {
      return res.status(404).json({ message: 'Announcement not found' });
    }

    res.json(announcement);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Create new announcement
// @route   POST /api/announcements
// @access  Private (Admin/Organizer)
const createAnnouncement = async (req, res) => {
  try {
    const {
      title,
      content,
      club,
      priority,
      type,
      targetAudience,
      expiryDate,
      attachments
    } = req.body;

    const announcement = await Announcement.create({
      title,
      content,
      club,
      author: req.user._id,
      priority,
      type,
      targetAudience,
      expiryDate,
      attachments
    });

    const populatedAnnouncement = await Announcement.findById(announcement._id)
      .populate('club', 'name')
      .populate('author', 'firstName lastName');

    // Send email notification to club members
    try {
      const clubData = await Club.findById(club).populate('members', 'email');
      
      if (clubData && clubData.members.length > 0) {
        const emails = clubData.members.map(member => member.email);
        
        await sendEmail({
          to: emails.join(','),
          subject: `${priority === 'urgent' ? '🚨 URGENT: ' : ''}${title}`,
          html: emailTemplates.announcementPosted(populatedAnnouncement)
        });
      }
    } catch (emailError) {
      console.error('Email sending failed:', emailError);
    }

    res.status(201).json(populatedAnnouncement);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Update announcement
// @route   PUT /api/announcements/:id
// @access  Private (Admin/Organizer)
const updateAnnouncement = async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id);

    if (!announcement) {
      return res.status(404).json({ message: 'Announcement not found' });
    }

    // Check if user is author or admin
    if (announcement.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to update this announcement' });
    }

    const updatedAnnouncement = await Announcement.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('club', 'name logo')
     .populate('author', 'firstName lastName');

    res.json(updatedAnnouncement);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Delete announcement
// @route   DELETE /api/announcements/:id
// @access  Private (Admin/Organizer)
const deleteAnnouncement = async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id);

    if (!announcement) {
      return res.status(404).json({ message: 'Announcement not found' });
    }

    // Check if user is author or admin
    if (announcement.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this announcement' });
    }

    await Announcement.findByIdAndDelete(req.params.id);

    res.json({ message: 'Announcement deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get announcements by club
// @route   GET /api/announcements/club/:clubId
// @access  Public
const getAnnouncementsByClub = async (req, res) => {
  try {
    const announcements = await Announcement.find({ 
      club: req.params.clubId,
      isActive: true 
    })
      .populate('author', 'firstName lastName')
      .sort({ priority: -1, createdAt: -1 });

    res.json(announcements);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getAnnouncements,
  getAnnouncementById,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
  getAnnouncementsByClub
};
