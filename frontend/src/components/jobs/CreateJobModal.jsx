import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { createJob } from '../../redux/slices/jobSlice';
import Modal from '../common/Modal';

const JOB_TYPES = ['Full-time', 'Part-time', 'Internship', 'Contract', 'Remote'];

const CreateJobModal = ({ isOpen, onClose }) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    title: '', company: '', location: '', salary: '',
    description: '', applyLink: '', deadline: '', jobType: 'Full-time',
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const result = await dispatch(createJob(form));
    if (!result.error) {
      setForm({ title: '', company: '', location: '', salary: '', description: '', applyLink: '', deadline: '', jobType: 'Full-time' });
      onClose();
    }
    setLoading(false);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Post a Job" size="lg">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Job Title *</label>
            <input name="title" value={form.title} onChange={handleChange} required placeholder="e.g. Software Engineer" className="input-field" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Company *</label>
            <input name="company" value={form.company} onChange={handleChange} required placeholder="Company name" className="input-field" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Location</label>
            <input name="location" value={form.location} onChange={handleChange} placeholder="e.g. Remote, New York" className="input-field" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Salary (optional)</label>
            <input name="salary" value={form.salary} onChange={handleChange} placeholder="e.g. $80k - $100k" className="input-field" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Job Type</label>
            <select name="jobType" value={form.jobType} onChange={handleChange} className="input-field">
              {JOB_TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Application Deadline</label>
            <input type="date" name="deadline" value={form.deadline} onChange={handleChange} className="input-field" />
          </div>
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Apply Link *</label>
          <input name="applyLink" value={form.applyLink} onChange={handleChange} required placeholder="https://..." className="input-field" type="url" />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Job Description *</label>
          <textarea name="description" value={form.description} onChange={handleChange} required rows={5} placeholder="Describe the role, requirements, benefits..." className="input-field resize-none" />
        </div>
        <div className="flex gap-3 pt-2">
          <button type="button" onClick={onClose} className="flex-1 btn-secondary">Cancel</button>
          <button type="submit" disabled={loading} className="flex-1 btn-primary">
            {loading ? 'Posting...' : 'Post Job'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default CreateJobModal;