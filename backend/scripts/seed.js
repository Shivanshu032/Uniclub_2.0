require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Club = require('../models/Club');
const Event = require('../models/Event');
const Announcement = require('../models/Announcement');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('MongoDB Connected');
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Club.deleteMany({});
    await Event.deleteMany({});
    await Announcement.deleteMany({});

    console.log('Cleared existing data...');

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);

    // Create users
    const admin = await User.create({
      firstName: 'Admin',
      lastName: 'User',
      email: 'admin@university.edu',
      password: hashedPassword,
      role: 'admin',
      studentId: 'ADM001',
      department: 'Administration',
      year: 4
    });

    const organizer1 = await User.create({
      firstName: 'John',
      lastName: 'Smith',
      email: 'john.smith@university.edu',
      password: hashedPassword,
      role: 'organizer',
      phone: '+1234567890',
      studentId: 'STU001',
      department: 'Computer Science',
      year: 3
    });

    const organizer2 = await User.create({
      firstName: 'Sarah',
      lastName: 'Johnson',
      email: 'sarah.johnson@university.edu',
      password: hashedPassword,
      role: 'organizer',
      phone: '+1234567891',
      studentId: 'STU002',
      department: 'Business',
      year: 2
    });

    const members = await User.insertMany([
      {
        firstName: 'Mike',
        lastName: 'Brown',
        email: 'mike.brown@university.edu',
        password: hashedPassword,
        role: 'member',
        studentId: 'STU003',
        department: 'Engineering',
        year: 2
      },
      {
        firstName: 'Emily',
        lastName: 'Davis',
        email: 'emily.davis@university.edu',
        password: hashedPassword,
        role: 'member',
        studentId: 'STU004',
        department: 'Arts',
        year: 1
      },
      {
        firstName: 'David',
        lastName: 'Wilson',
        email: 'david.wilson@university.edu',
        password: hashedPassword,
        role: 'member',
        studentId: 'STU005',
        department: 'Science',
        year: 3
      },
      {
        firstName: 'Lisa',
        lastName: 'Anderson',
        email: 'lisa.anderson@university.edu',
        password: hashedPassword,
        role: 'member',
        studentId: 'STU006',
        department: 'Computer Science',
        year: 2
      }
    ]);

    console.log('Users created...');

    // Create clubs
    const techClub = await Club.create({
      name: 'Tech Innovators Club',
      description: 'A club for technology enthusiasts to learn, share, and innovate together. We organize workshops, hackathons, and tech talks.',
      category: 'Technical',
      organizers: [organizer1._id],
      members: [organizer1._id, members[0]._id, members[3]._id],
      contactEmail: 'tech@university.edu',
      foundedDate: new Date('2020-09-01'),
      socialLinks: {
        facebook: 'https://facebook.com/techinnovators',
        instagram: 'https://instagram.com/techinnovators',
        website: 'https://techinnovators.university.edu'
      }
    });

    const sportsClub = await Club.create({
      name: 'University Sports Club',
      description: 'Promoting fitness, sportsmanship, and healthy competition. Join us for various sports events and training sessions.',
      category: 'Sports',
      organizers: [organizer2._id],
      members: [organizer2._id, members[1]._id, members[2]._id],
      contactEmail: 'sports@university.edu',
      foundedDate: new Date('2019-08-15'),
      socialLinks: {
        facebook: 'https://facebook.com/unisports',
        instagram: 'https://instagram.com/unisports'
      }
    });

    const culturalClub = await Club.create({
      name: 'Cultural Arts Society',
      description: 'Celebrating diversity through music, dance, drama, and visual arts. Express yourself and explore different cultures.',
      category: 'Cultural',
      organizers: [organizer1._id],
      members: [organizer1._id, members[1]._id],
      contactEmail: 'cultural@university.edu',
      foundedDate: new Date('2018-09-20')
    });

    console.log('Clubs created...');

    // Update users with clubs
    await User.findByIdAndUpdate(organizer1._id, {
      $set: { clubs: [techClub._id, culturalClub._id] }
    });
    await User.findByIdAndUpdate(organizer2._id, {
      $set: { clubs: [sportsClub._id] }
    });

    // Create events
    const events = await Event.insertMany([
      {
        title: 'Web Development Workshop',
        description: 'Learn modern web development with React, Node.js, and MongoDB. Build real-world projects and enhance your skills.',
        club: techClub._id,
        organizer: organizer1._id,
        eventDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
        eventTime: '14:00',
        location: 'Computer Lab A, Building 3',
        capacity: 30,
        registrationDeadline: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
        category: 'Workshop',
        status: 'upcoming',
        tags: ['web', 'react', 'nodejs', 'development']
      },
      {
        title: 'AI & Machine Learning Seminar',
        description: 'Expert talk on the latest trends in AI and ML. Learn about neural networks, deep learning, and practical applications.',
        club: techClub._id,
        organizer: organizer1._id,
        eventDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days from now
        eventTime: '15:30',
        location: 'Auditorium Hall',
        capacity: 100,
        registrationDeadline: new Date(Date.now() + 12 * 24 * 60 * 60 * 1000),
        category: 'Seminar',
        status: 'upcoming',
        tags: ['AI', 'machine learning', 'seminar']
      },
      {
        title: 'Annual Basketball Tournament',
        description: 'Inter-department basketball championship. Form your teams and compete for the trophy!',
        club: sportsClub._id,
        organizer: organizer2._id,
        eventDate: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000), // 21 days from now
        eventTime: '09:00',
        location: 'University Sports Complex',
        capacity: 80,
        registrationDeadline: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
        category: 'Competition',
        status: 'upcoming',
        tags: ['basketball', 'tournament', 'sports']
      },
      {
        title: 'Cultural Night 2025',
        description: 'A spectacular evening of music, dance, and performances celebrating cultural diversity.',
        club: culturalClub._id,
        organizer: organizer1._id,
        eventDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
        eventTime: '18:00',
        location: 'Main Amphitheater',
        capacity: 200,
        registrationDeadline: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000),
        category: 'Cultural',
        status: 'upcoming',
        tags: ['cultural', 'performance', 'music', 'dance']
      },
      {
        title: 'Coding Bootcamp',
        description: 'Intensive 3-day coding bootcamp covering data structures, algorithms, and interview preparation.',
        club: techClub._id,
        organizer: organizer1._id,
        eventDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000), // 45 days from now
        eventTime: '10:00',
        location: 'Computer Lab B, Building 3',
        capacity: 25,
        registrationDeadline: new Date(Date.now() + 40 * 24 * 60 * 60 * 1000),
        category: 'Workshop',
        status: 'upcoming',
        tags: ['coding', 'bootcamp', 'algorithms']
      }
    ]);

    console.log('Events created...');

    // Create announcements
    await Announcement.insertMany([
      {
        title: 'New Workshop Series Starting Soon!',
        content: 'We are excited to announce a new series of workshops on cutting-edge technologies. Stay tuned for registration details!',
        club: techClub._id,
        author: organizer1._id,
        priority: 'high',
        type: 'important',
        targetAudience: 'all'
      },
      {
        title: 'Club Membership Drive',
        content: 'Join Tech Innovators Club and be part of an amazing community of tech enthusiasts. Learn, build, and grow together!',
        club: techClub._id,
        author: organizer1._id,
        priority: 'medium',
        type: 'general',
        targetAudience: 'all'
      },
      {
        title: 'Sports Complex Renovation',
        content: 'The sports complex will undergo renovation next month. Some facilities may be temporarily unavailable. We apologize for any inconvenience.',
        club: sportsClub._id,
        author: organizer2._id,
        priority: 'urgent',
        type: 'important',
        targetAudience: 'members'
      },
      {
        title: 'Cultural Festival Volunteers Needed',
        content: 'We are looking for enthusiastic volunteers to help organize our upcoming cultural festival. Great opportunity to develop your skills!',
        club: culturalClub._id,
        author: organizer1._id,
        priority: 'medium',
        type: 'general',
        targetAudience: 'members'
      }
    ]);

    console.log('Announcements created...');

    console.log('\n=== SEED DATA SUMMARY ===');
    console.log(`Admin: admin@university.edu / password123`);
    console.log(`Organizer 1: john.smith@university.edu / password123`);
    console.log(`Organizer 2: sarah.johnson@university.edu / password123`);
    console.log(`Members: mike.brown@university.edu, emily.davis@university.edu, etc. / password123`);
    console.log(`Clubs created: ${await Club.countDocuments()}`);
    console.log(`Events created: ${await Event.countDocuments()}`);
    console.log(`Announcements created: ${await Announcement.countDocuments()}`);
    console.log('========================\n');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

connectDB().then(() => seedData());
