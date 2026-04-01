import React, { useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FiCamera } from 'react-icons/fi';
import { updateProfile } from '../../redux/slices/userSlice';
import Modal from '../common/Modal';
import Avatar from '../common/Avatar';

const EditProfileModal = ({ isOpen, onClose }) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const [loading, setLoading] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [avatarFile, setAvatarFile] = useState(null);
  const fileRef = useRef();

  const [form, setForm] = useState({
    name: user?.name || '',
    bio: user?.bio || '',
    location: user?.location || '',
    course: user?.course || '',
    year: user?.year || '',
    skills: user?.skills?.join(', ') || '',
    company: user?.company || '',
    jobRole: user?.jobRole || '',
    experience: user?.experience || '',
    linkedin: user?.linkedin || '',
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatarFile(file);
      setAvatarPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData();
    Object.entries(form).forEach(([key, val]) => formData.append(key, val));
    if (avatarFile) formData.append('profilePicture', avatarFile);
    const result = await dispatch(updateProfile(formData));
    if (!result.error) onClose();
    setLoading(false);
  };

  const previewUser = avatarPreview ? { ...user, profilePicture: avatarPreview } : user;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit Profile" size="lg">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Avatar */}
        <div className="flex justify-center">
          <div className="relative">
            <Avatar user={previewUser} size="xl" />
            <button
              type="button"
              onClick={() => fileRef.current.click()}
              className="absolute bottom-0 right-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white hover:bg-blue-700 transition-colors"
            >
              <FiCamera size={14} />
            </button>
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
          </div>
        </div>

        {/* Common fields */}
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2">
            <label className="block text-xs font-medium text-gray-700 mb-1">Full Name</label>
            <input name="name" value={form.name} onChange={handleChange} className="input-field" />
          </div>
          <div className="col-span-2">
            <label className="block text-xs font-medium text-gray-700 mb-1">Bio</label>
            <textarea name="bio" value={form.bio} onChange={handleChange} rows={3} placeholder="Tell your story..." className="input-field resize-none" maxLength={500} />
          </div>
          <div className="col-span-2">
            <label className="block text-xs font-medium text-gray-700 mb-1">Location</label>
            <input name="location" value={form.location} onChange={handleChange} placeholder="City, Country" className="input-field" />
          </div>
        </div>

        {/* Student fields */}
        {user?.role === 'student' && (
          <div className="grid grid-cols-2 gap-4 p-4 bg-green-50 rounded-xl">
            <p className="col-span-2 text-xs font-semibold text-green-700">Student Details</p>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Course</label>
              <input name="course" value={form.course} onChange={handleChange} placeholder="e.g. B.Tech CSE" className="input-field" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Year</label>
              <input name="year" value={form.year} onChange={handleChange} placeholder="e.g. 3rd Year" className="input-field" />
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-gray-700 mb-1">Skills (comma separated)</label>
              <input name="skills" value={form.skills} onChange={handleChange} placeholder="React, Node.js, Python" className="input-field" />
            </div>
          </div>
        )}

        {/* Alumni fields */}
        {user?.role === 'alumni' && (
          <div className="grid grid-cols-2 gap-4 p-4 bg-blue-50 rounded-xl">
            <p className="col-span-2 text-xs font-semibold text-blue-700">Alumni Details</p>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Company</label>
              <input name="company" value={form.company} onChange={handleChange} placeholder="Company name" className="input-field" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Job Role</label>
              <input name="jobRole" value={form.jobRole} onChange={handleChange} placeholder="e.g. Software Engineer" className="input-field" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Experience</label>
              <input name="experience" value={form.experience} onChange={handleChange} placeholder="e.g. 5 years" className="input-field" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">LinkedIn URL</label>
              <input name="linkedin" value={form.linkedin} onChange={handleChange} placeholder="https://linkedin.com/in/..." className="input-field" type="url" />
            </div>
          </div>
        )}

        <div className="flex gap-3 pt-2">
          <button type="button" onClick={onClose} className="flex-1 btn-secondary">Cancel</button>
          <button type="submit" disabled={loading} className="flex-1 btn-primary">
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default EditProfileModal;