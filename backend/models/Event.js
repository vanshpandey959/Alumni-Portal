const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema(
  {
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Event title is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Event description is required'],
      maxlength: [2000, 'Description too long'],
    },
    date: { type: Date, required: [true, 'Event date is required'] },
    time: { type: String, default: '' },
    venue: { type: String, default: 'Online' },
    registrationLink: { type: String, default: '' },
    image: { type: String, default: '' },
    eventType: {
      type: String,
      enum: ['webinar', 'workshop', 'meetup', 'reunion', 'seminar', 'other'],
      default: 'other',
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Event', eventSchema);