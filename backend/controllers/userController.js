const User = require('../models/User');
const { deleteFromCloudinary } = require('../utils/cloudinary');

// @desc    Get user profile
// @route   GET /api/users/profile/:id
// @access  Private
const getUserProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.json({ success: true, user });
  } catch (err) {
    next(err);
  }
};

// @desc    Update profile
// @route   PUT /api/users/profile/update
// @access  Private  
const updateProfile = async (req, res, next) => {
  try {
    const { name, bio, location, course, year, skills, company, jobRole, experience, linkedin } = req.body;

    const updateData = { name, bio, location };

    if (req.user.role === 'student') {
      updateData.course = course;
      updateData.year = year;
      updateData.skills = skills ? (Array.isArray(skills) ? skills : skills.split(',').map((s) => s.trim())) : [];
    }
    if (req.user.role === 'alumni') {
      updateData.company = company;
      updateData.jobRole = jobRole;
      updateData.experience = experience;
      updateData.linkedin = linkedin;
    }

    // Handle profile picture upload
    if (req.file) {
      // Delete old picture if exists
      if (req.user.profilePicturePublicId) {
        await deleteFromCloudinary(req.user.profilePicturePublicId);
      }
      updateData.profilePicture = req.file.path;
      updateData.profilePicturePublicId = req.file.filename;
    }

    const user = await User.findByIdAndUpdate(req.user._id, updateData, {
      new: true,
      runValidators: true,
    }).select('-password');

    res.json({ success: true, message: 'Profile updated successfully', user });
  } catch (err) {
    next(err);
  }
};

// @desc    Upload resume (Alumni only)
// @route   PUT /api/users/resume
// @access  Private (Alumni)
const uploadResume = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: 'No file uploaded' });

    if (req.user.resumePublicId) {
      await deleteFromCloudinary(req.user.resumePublicId, 'raw');
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { resume: req.file.path, resumePublicId: req.file.filename },
      { new: true }
    ).select('-password');

    res.json({ success: true, message: 'Resume uploaded successfully', user });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all alumni
// @route   GET /api/users/alumni
// @access  Private
const getAllAlumni = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 12;
    const skip = (page - 1) * limit;
    const search = req.query.search || '';
 
    const query = { role: 'alumni', isActive: true };
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } },
        { jobRole: { $regex: search, $options: 'i' } },
      ];
    }

    const [alumni, total] = await Promise.all([
      User.find(query).select('-password').sort({ createdAt: -1 }).skip(skip).limit(limit),
      User.countDocuments(query),
    ]);

    res.json({ success: true, alumni, total, page, pages: Math.ceil(total / limit) });
  } catch (err) {
    next(err);
  }
};

module.exports = { getUserProfile, updateProfile, uploadResume, getAllAlumni };