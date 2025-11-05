const Club = require('../models/Club');
const User = require('../models/User');

// @desc    Get all clubs
// @route   GET /api/clubs
// @access  Public
const getClubs = async (req, res) => {
  try {
    const { category, search } = req.query;
    let query = { isActive: true };

    if (category) {
      query.category = category;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const clubs = await Club.find(query)
      .populate('organizers', 'firstName lastName email')
      .sort({ createdAt: -1 });

    res.json(clubs);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get single club
// @route   GET /api/clubs/:id
// @access  Public
const getClubById = async (req, res) => {
  try {
    const club = await Club.findById(req.params.id)
      .populate('organizers', 'firstName lastName email phone')
      .populate('members', 'firstName lastName email studentId');

    if (!club) {
      return res.status(404).json({ message: 'Club not found' });
    }

    res.json(club);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Create new club
// @route   POST /api/clubs
// @access  Private (Admin only)
const createClub = async (req, res) => {
  try {
    const { name, description, category, logo, organizers, contactEmail, socialLinks, foundedDate } = req.body;

    const club = await Club.create({
      name,
      description,
      category,
      logo,
      organizers: organizers || [],
      contactEmail,
      socialLinks,
      foundedDate
    });

    // Update users' club references
    if (organizers && organizers.length > 0) {
      await User.updateMany(
        { _id: { $in: organizers } },
        { $addToSet: { clubs: club._id }, role: 'organizer' }
      );
    }

    res.status(201).json(club);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Update club
// @route   PUT /api/clubs/:id
// @access  Private (Admin/Organizer)
const updateClub = async (req, res) => {
  try {
    const club = await Club.findById(req.params.id);

    if (!club) {
      return res.status(404).json({ message: 'Club not found' });
    }

    const updatedClub = await Club.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json(updatedClub);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Delete club
// @route   DELETE /api/clubs/:id
// @access  Private (Admin only)
const deleteClub = async (req, res) => {
  try {
    const club = await Club.findById(req.params.id);

    if (!club) {
      return res.status(404).json({ message: 'Club not found' });
    }

    await Club.findByIdAndDelete(req.params.id);

    res.json({ message: 'Club deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Join club
// @route   POST /api/clubs/:id/join
// @access  Private
const joinClub = async (req, res) => {
  try {
    const club = await Club.findById(req.params.id);

    if (!club) {
      return res.status(404).json({ message: 'Club not found' });
    }

    // Check if already a member
    if (club.members.includes(req.user._id)) {
      return res.status(400).json({ message: 'Already a member of this club' });
    }

    club.members.push(req.user._id);
    await club.save();

    // Update user's clubs
    await User.findByIdAndUpdate(req.user._id, {
      $addToSet: { clubs: club._id }
    });

    res.json({ message: 'Successfully joined the club' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Leave club
// @route   POST /api/clubs/:id/leave
// @access  Private
const leaveClub = async (req, res) => {
  try {
    const club = await Club.findById(req.params.id);

    if (!club) {
      return res.status(404).json({ message: 'Club not found' });
    }

    club.members = club.members.filter(member => member.toString() !== req.user._id.toString());
    await club.save();

    // Update user's clubs
    await User.findByIdAndUpdate(req.user._id, {
      $pull: { clubs: club._id }
    });

    res.json({ message: 'Successfully left the club' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get club members
// @route   GET /api/clubs/:id/members
// @access  Private
const getClubMembers = async (req, res) => {
  try {
    const { page = 1, limit = 10, search } = req.query;
    
    const club = await Club.findById(req.params.id);

    if (!club) {
      return res.status(404).json({ message: 'Club not found' });
    }

    let query = { _id: { $in: club.members } };

    if (search) {
      query.$or = [
        { firstName: { $regex: search, $options: 'i' } },
        { lastName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { studentId: { $regex: search, $options: 'i' } }
      ];
    }

    const members = await User.find(query)
      .select('-password')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const count = await User.countDocuments(query);

    res.json({
      members,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      total: count
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getClubs,
  getClubById,
  createClub,
  updateClub,
  deleteClub,
  joinClub,
  leaveClub,
  getClubMembers
};
