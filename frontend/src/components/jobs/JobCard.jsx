import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  FiBriefcase, FiMapPin, FiDollarSign, FiClock,
  FiExternalLink, FiTrash2, FiCalendar,
} from 'react-icons/fi';
import { deleteJob } from '../../redux/slices/jobSlice';
import Avatar from '../common/Avatar';
import ConfirmDialog from '../common/ConfirmDialog';
import { timeAgo, formatDate, isDeadlinePast, daysUntilDeadline } from '../../utils/helpers';

const JobTypeColors = {
  'Full-time': 'badge-blue',
  'Part-time': 'badge-green',
  'Internship': 'badge-purple',
  'Contract': 'badge-orange',
  'Remote': 'badge-green',
};

const JobCard = ({ job }) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const isOwner = job.postedBy?._id === user?._id;
  const isAdmin = user?.role === 'admin';
  const deadlinePast = isDeadlinePast(job.deadline);
  const daysLeft = daysUntilDeadline(job.deadline);

  const handleDelete = async () => {
    await dispatch(deleteJob(job._id));
    setConfirmDelete(false);
  };

  return (
    <>
      <div className="card hover:shadow-md transition-shadow duration-200">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 flex-1 min-w-0">
            <div className="w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
              <FiBriefcase className="text-blue-600" size={20} />
            </div>
            <div className="min-w-0">
              <h3 className="font-semibold text-gray-900 text-sm truncate">{job.title}</h3>
              <p className="text-blue-600 font-medium text-sm">{job.company}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className={`badge ${JobTypeColors[job.jobType] || 'badge-blue'}`}>{job.jobType}</span>
            {(isOwner || isAdmin) && (
              <button
                onClick={() => setConfirmDelete(true)}
                className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
              >
                <FiTrash2 size={15} />
              </button>
            )}
          </div>
        </div>

        {/* Meta */}
        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-xs text-gray-500">
          <span className="flex items-center gap-1"><FiMapPin size={12} />{job.location}</span>
          {job.salary && <span className="flex items-center gap-1"><FiDollarSign size={12} />{job.salary}</span>}
          <span className="flex items-center gap-1"><FiClock size={12} />{timeAgo(job.createdAt)}</span>
          {job.deadline && (
            <span className={`flex items-center gap-1 ${deadlinePast ? 'text-red-500' : daysLeft <= 7 ? 'text-orange-500' : ''}`}>
              <FiCalendar size={12} />
              {deadlinePast ? 'Expired' : `${daysLeft}d left`}
            </span>
          )}
        </div>

        {/* Description */}
        <p className={`text-sm text-gray-600 mt-3 leading-relaxed ${expanded ? '' : 'line-clamp-2'}`}>
          {job.description}
        </p>
        {job.description?.length > 120 && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-xs text-blue-600 hover:underline mt-1"
          >
            {expanded ? 'Show less' : 'Read more'}
          </button>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
          <div className="flex items-center gap-2">
            <Avatar user={job.postedBy} size="xs" />
            <span className="text-xs text-gray-500">{job.postedBy?.name}</span>
          </div>
          <a
            href={job.applyLink}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center gap-1.5 text-sm font-medium px-4 py-1.5 rounded-lg transition-colors ${
              deadlinePast
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed pointer-events-none'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            Apply Now <FiExternalLink size={13} />
          </a>
        </div>
      </div>

      <ConfirmDialog
        isOpen={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        onConfirm={handleDelete}
        title="Delete Job"
        message="Are you sure you want to delete this job posting?"
      />
    </>
  );
};

export default JobCard;