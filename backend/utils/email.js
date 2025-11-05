const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
});

const sendEmail = async (options) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: options.to,
      subject: options.subject,
      html: options.html
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent: ', info.messageId);
    return info;
  } catch (error) {
    console.error('Email sending error:', error);
    throw error;
  }
};

// Email templates
const emailTemplates = {
  eventCreated: (eventDetails) => `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #4F46E5;">New Event: ${eventDetails.title}</h2>
      <p>A new event has been created!</p>
      <div style="background: #F3F4F6; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <p><strong>Event:</strong> ${eventDetails.title}</p>
        <p><strong>Date:</strong> ${new Date(eventDetails.eventDate).toLocaleDateString()}</p>
        <p><strong>Time:</strong> ${eventDetails.eventTime}</p>
        <p><strong>Location:</strong> ${eventDetails.location}</p>
        <p><strong>Description:</strong> ${eventDetails.description}</p>
      </div>
      <p>Register now to secure your spot!</p>
      <a href="${process.env.CLIENT_URL}/events/${eventDetails._id}" 
         style="background: #4F46E5; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block; margin: 10px 0;">
        View Event Details
      </a>
    </div>
  `,
  
  eventReminder: (eventDetails) => `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #DC2626;">Event Reminder: ${eventDetails.title}</h2>
      <p>This is a reminder about your registered event!</p>
      <div style="background: #FEF3C7; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <p><strong>Event:</strong> ${eventDetails.title}</p>
        <p><strong>Date:</strong> ${new Date(eventDetails.eventDate).toLocaleDateString()}</p>
        <p><strong>Time:</strong> ${eventDetails.eventTime}</p>
        <p><strong>Location:</strong> ${eventDetails.location}</p>
      </div>
      <p>Don't forget to attend! We're looking forward to seeing you there.</p>
    </div>
  `,
  
  announcementPosted: (announcement) => `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #059669;">New Announcement: ${announcement.title}</h2>
      <div style="background: #F3F4F6; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <p><strong>Priority:</strong> <span style="color: ${announcement.priority === 'urgent' ? '#DC2626' : '#059669'}; text-transform: uppercase;">${announcement.priority}</span></p>
        <p><strong>Content:</strong></p>
        <p>${announcement.content}</p>
      </div>
      <p>Stay updated with the latest information!</p>
    </div>
  `,
  
  registrationConfirmation: (eventDetails, userName) => `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #10B981;">Registration Confirmed!</h2>
      <p>Hi ${userName},</p>
      <p>Your registration for the following event has been confirmed:</p>
      <div style="background: #ECFDF5; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <p><strong>Event:</strong> ${eventDetails.title}</p>
        <p><strong>Date:</strong> ${new Date(eventDetails.eventDate).toLocaleDateString()}</p>
        <p><strong>Time:</strong> ${eventDetails.eventTime}</p>
        <p><strong>Location:</strong> ${eventDetails.location}</p>
      </div>
      <p>We look forward to seeing you at the event!</p>
    </div>
  `
};

module.exports = { sendEmail, emailTemplates };
