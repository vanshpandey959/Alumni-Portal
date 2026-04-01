const Event = require('../models/Event');

// @desc    Create event
// @route   POST /api/events
// @access  Private (Admin)
const createEvent = async (req, res, next) => {
  try {
    const { title, description, date, time, venue, registrationLink, eventType } = req.body;

    const event = await Event.create({
      createdBy: req.user._id,
      title, description, date, time, venue, registrationLink, eventType,
      image: req.file ? req.file.path : '',
    });

    await event.populate('createdBy', 'name profilePicture');
    res.status(201).json({ success: true, message: 'Event created successfully', event });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all events
// @route   GET /api/events
// @access  Private
const getEvents = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const upcoming = req.query.upcoming === 'true';

    const query = { isActive: true };
    if (upcoming) query.date = { $gte: new Date() };

    const [events, total] = await Promise.all([
      Event.find(query)
        .populate('createdBy', 'name profilePicture')
        .sort({ date: upcoming ? 1 : -1 })
        .skip(skip)
        .limit(limit),
      Event.countDocuments(query),
    ]); 

    res.json({ success: true, events, total, page, pages: Math.ceil(total / limit) });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete event
// @route   DELETE /api/events/:id
// @access  Private (Admin)
const deleteEvent = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ success: false, message: 'Event not found' });

    await event.deleteOne();
    res.json({ success: true, message: 'Event deleted successfully' });
  } catch (err) {
    next(err);
  }
};

// @desc    Update event
// @route   PUT /api/events/:id
// @access  Private (Admin)
const updateEvent = async (req, res, next) => {
  try {
    const event = await Event.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true,
    }).populate('createdBy', 'name profilePicture');

    if (!event) return res.status(404).json({ success: false, message: 'Event not found' });
    res.json({ success: true, message: 'Event updated', event });
  } catch (err) {
    next(err);
  }
};

module.exports = { createEvent, getEvents, deleteEvent, updateEvent };