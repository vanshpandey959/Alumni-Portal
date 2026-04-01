import React from 'react';
import { Link } from 'react-router-dom';
import { FiBriefcase, FiMapPin, FiLinkedin, FiMessageSquare } from 'react-icons/fi';
import Avatar from '../common/Avatar';

const AlumniCard = ({ alumni }) => {
  return (
    <div className="card hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 flex flex-col">
      {/* Header */}
      <div className="flex items-start gap-3">
        <Link to={`/profile/${alumni._id}`}>
          <Avatar user={alumni} size="lg" />
        </Link>
        <div className="flex-1 min-w-0">
          <Link to={`/profile/${alumni._id}`} className="font-semibold text-gray-900 hover:text-blue-600 block truncate">
            {alumni.name}
          </Link>
          {alumni.jobRole && (
            <p className="text-sm text-blue-600 font-medium truncate">{alumni.jobRole}</p>
          )}
          {alumni.company && (
            <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5 truncate">
              <FiBriefcase size={11} /> {alumni.company}
            </p>
          )}
        </div>
      </div>

      {/* Bio */}
      {alumni.bio && (
        <p className="text-xs text-gray-500 mt-3 line-clamp-2">{alumni.bio}</p>
      )}

      {/* Meta */}
      <div className="flex flex-col gap-1 mt-3 text-xs text-gray-400">
        {alumni.location && (
          <span className="flex items-center gap-1"><FiMapPin size={11} />{alumni.location}</span>
        )}
        {alumni.experience && (
          <span className="flex items-center gap-1"><FiBriefcase size={11} />{alumni.experience} experience</span>
        )}
      </div>

      {/* Skills */}
      {alumni.skills?.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-3">
          {alumni.skills.slice(0, 4).map((skill, i) => (
            <span key={i} className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded-full text-xs">{skill}</span>
          ))}
          {alumni.skills.length > 4 && (
            <span className="px-2 py-0.5 bg-gray-100 text-gray-500 rounded-full text-xs">+{alumni.skills.length - 4}</span>
          )}
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2 mt-4 pt-3 border-t border-gray-100 mt-auto">
        <Link
          to={`/profile/${alumni._id}`}
          className="flex-1 text-center btn-secondary text-xs py-1.5"
        >
          View Profile
        </Link>
        {alumni.linkedin && (
          <a
            href={alumni.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors"
          >
            <FiLinkedin size={16} />
          </a>
        )}
        <button
          className="p-1.5 bg-gray-100 text-gray-500 rounded-lg hover:bg-gray-200 transition-colors"
          title="Message (Coming soon)"
        >
          <FiMessageSquare size={16} />
        </button>
      </div>
    </div>
  );
};

export default AlumniCard;