const mongoose = require('mongoose');

const clubSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Club name is required'],
    trim: true,
    unique: true
  },
  description: {
    type: String,
    required: [true, 'Club description is required']
  },
  category: {
    type: String,
    required: true,
    enum: ['Technical', 'Sports', 'Cultural', 'Arts', 'Academic', 'Social', 'Other']
  },
  logo: {
    type: String,
    default: ''
  },
  organizers: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  members: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  foundedDate: {
    type: Date
  },
  contactEmail: {
    type: String,
    trim: true
  },
  socialLinks: {
    facebook: String,
    instagram: String,
    twitter: String,
    website: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

module.exports = mongoose.model('Club', clubSchema);
