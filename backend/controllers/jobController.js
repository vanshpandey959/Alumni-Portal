const Job = require('../models/Job');

// @desc    Create job
// @route   POST /api/jobs
// @access  Private (Alumni)
const createJob = async (req, res, next) => {
  try {
    const { title, company, location, salary, description, applyLink, deadline, jobType } = req.body;

    const job = await Job.create({
      postedBy: req.user._id,
      title, company, location, salary, description, applyLink, deadline, jobType,
    });

    await job.populate('postedBy', 'name profilePicture company jobRole');
    res.status(201).json({ success: true, message: 'Job posted successfully', job });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all jobs
// @route   GET /api/jobs
// @access  Private
const getJobs = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const search = req.query.search || '';
    const jobType = req.query.jobType || '';

    const query = { isActive: true };
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } },
      ];
    }
    if (jobType) query.jobType = jobType;

    const [jobs, total] = await Promise.all([
      Job.find(query)
        .populate('postedBy', 'name profilePicture company jobRole')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Job.countDocuments(query),
    ]);

    res.json({ success: true, jobs, total, page, pages: Math.ceil(total / limit) });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single job
// @route   GET /api/jobs/:id
// @access  Private
const getJob = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id).populate('postedBy', 'name profilePicture company jobRole');
    if (!job) return res.status(404).json({ success: false, message: 'Job not found' });
    res.json({ success: true, job });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete job
// @route   DELETE /api/jobs/:id
// @access  Private (Author / Admin)
const deleteJob = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ success: false, message: 'Job not found' });

    if (job.postedBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    await job.deleteOne();
    res.json({ success: true, message: 'Job deleted successfully' });
  } catch (err) {
    next(err);
  }
};

// @desc    Update job
// @route   PUT /api/jobs/:id
// @access  Private (Author / Admin)
const updateJob = async (req, res, next) => {
  try {
    let job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ success: false, message: 'Job not found' });

    if (job.postedBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    job = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
      .populate('postedBy', 'name profilePicture company jobRole');

    res.json({ success: true, message: 'Job updated', job });
  } catch (err) {
    next(err);
  }
};

module.exports = { createJob, getJobs, getJob, deleteJob, updateJob };