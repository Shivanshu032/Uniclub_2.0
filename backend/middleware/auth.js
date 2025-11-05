const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Protect routes - verify JWT token
const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Get token from header
      token = req.headers.authorization.split(' ')[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Get user from token
      req.user = await User.findById(decoded.id).select('-password');

      if (!req.user) {
        return res.status(401).json({ message: 'User not found' });
      }

      next();
    } catch (error) {
      console.error(error);
      return res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    return res.status(401).json({ message: 'Not authorized, no token' });
  }
};

// Role-based authorization
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: `User role '${req.user.role}' is not authorized to access this route`
      });
    }
    next();
  };
};

// Check if user is organizer of the club
const isClubOrganizer = async (req, res, next) => {
  try {
    const Club = require('../models/Club');
    const clubId = req.params.clubId || req.body.club;
    
    const club = await Club.findById(clubId);
    
    if (!club) {
      return res.status(404).json({ message: 'Club not found' });
    }

    // Admin can access everything, or user must be an organizer
    if (req.user.role === 'admin' || club.organizers.includes(req.user._id)) {
      next();
    } else {
      return res.status(403).json({ message: 'Not authorized as club organizer' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { protect, authorize, isClubOrganizer };
