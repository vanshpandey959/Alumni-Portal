import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  FiBriefcase, FiMapPin, FiLinkedin, FiEdit2,
  FiFileText, FiDownload, FiCalendar, FiAward,
} from 'react-icons/fi';
import { fetchUserProfile } from '../redux/slices/userSlice';
import EditProfileModal from '../components/profile/EditProfileModal';
import Avatar from '../components/common/Avatar';
import Spinner from '../components/common/Spinner';
import { formatDate, getRoleBadgeClass } from '../utils/helpers';

const ProfilePage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { user: currentUser } = useSelector((state) => state.auth);
  const { viewedProfile, loading } = useSelector((state) => state.users);
  const [showEdit, setShowEdit] = useState(false);

  const isOwnProfile = currentUser?._id === id;
  const profile = isOwnProfile ? currentUser : viewedProfile;

  useEffect(() => {
    dispatch(fetchUserProfile(id));
  }, [dispatch, id]);

  if (loading && !profile) return <Spinner fullScreen />;
  if (!profile) return <div className="text-center py-20 text-gray-500">User not found.</div>;

  return (
    <>
      <div className="max-w-2xl mx-auto space-y-4">
        {/* Profile card */}
        <div className="card">
          {/* Cover gradient */}
          <div className="h-24 rounded-xl bg-gradient-to-r from-blue-500 to-blue-700 mb-14 relative">
            {isOwnProfile && (
              <button
                onClick={() => setShowEdit(true)}
                className="absolute top-3 right-3 flex items-center gap-1.5 px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white rounded-lg text-xs font-medium hover:bg-white/30 transition-colors"
              >
                <FiEdit2 size={13} /> Edit Profile
              </button>
            )}
          </div>

          {/* Avatar */}
          <div className="absolute mt-[-90px] ml-4">
            <div className="border-4 border-white rounded-full shadow-lg">
              <Avatar user={profile} size="xl" />
            </div>
          </div>

          {/* Info */}
          <div className="mt-2 pt-2">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-xl font-bold text-gray-900">{profile.name}</h1>
                  <span className={`badge ${getRoleBadgeClass(profile.role)}`}>{profile.role}</span>
                </div>
                {profile.role === 'alumni' && profile.jobRole && (
                  <p className="text-blue-600 font-medium mt-0.5">{profile.jobRole}</p>
                )}
                {profile.role === 'student' && profile.course && (
                  <p className="text-blue-600 font-medium mt-0.5">{profile.course}</p>
                )}
              </div>
            </div>

            {profile.bio && (
              <p className="text-gray-600 text-sm mt-3 leading-relaxed">{profile.bio}</p>
            )}

            {/* Meta info */}
            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-sm text-gray-500">
              {profile.location && (
                <span className="flex items-center gap-1.5"><FiMapPin size={14} className="text-blue-500" />{profile.location}</span>
              )}
              {profile.company && (
                <span className="flex items-center gap-1.5"><FiBriefcase size={14} className="text-blue-500" />{profile.company}</span>
              )}
              {profile.experience && (
                <span className="flex items-center gap-1.5"><FiAward size={14} className="text-blue-500" />{profile.experience} experience</span>
              )}
              <span className="flex items-center gap-1.5"><FiCalendar size={14} className="text-blue-500" />Joined {formatDate(profile.createdAt)}</span>
            </div>

            {/* LinkedIn */}
            {profile.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 mt-3 text-sm text-blue-600 hover:underline"
              >
                <FiLinkedin size={15} /> LinkedIn Profile
              </a>
            )}
          </div>
        </div>

        {/* Skills (student) */}
        {profile.role === 'student' && profile.skills?.length > 0 && (
          <div className="card">
            <h2 className="font-semibold text-gray-900 mb-3">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {profile.skills.map((skill, i) => (
                <span key={i} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">{skill}</span>
              ))}
            </div>
          </div>
        )}

        {/* Resume (alumni) */}
        {profile.role === 'alumni' && profile.resume && (
          <div className="card">
            <h2 className="font-semibold text-gray-900 mb-3">Resume</h2>
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
            >
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                <FiFileText className="text-red-500" size={20} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800">Resume / CV</p>
                <p className="text-xs text-gray-500">Click to view or download</p>
              </div>
              <FiDownload className="text-gray-400" size={18} />
            </a>
          </div>
        )}

        {/* Academic info (student) */}
        {profile.role === 'student' && (profile.course || profile.year) && (
          <div className="card">
            <h2 className="font-semibold text-gray-900 mb-3">Academic Details</h2>
            <div className="grid grid-cols-2 gap-4">
              {profile.course && (
                <div>
                  <p className="text-xs text-gray-500 mb-0.5">Course</p>
                  <p className="text-sm font-medium text-gray-800">{profile.course}</p>
                </div>
              )}
              {profile.year && (
                <div>
                  <p className="text-xs text-gray-500 mb-0.5">Year</p>
                  <p className="text-sm font-medium text-gray-800">{profile.year}</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {isOwnProfile && (
        <EditProfileModal isOpen={showEdit} onClose={() => setShowEdit(false)} />
      )}
    </>
  );
};

export default ProfilePage;