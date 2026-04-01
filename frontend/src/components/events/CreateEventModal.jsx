import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { createEvent } from '../../redux/slices/eventSlice';
import Modal from '../common/Modal';

const EVENT_TYPES = ['webinar', 'workshop', 'meetup', 'reunion', 'seminar', 'other'];

const CreateEventModal = ({ isOpen, onClose }) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    title: '', description: '', date: '', time: '',
    venue: '', registrationLink: '', eventType: 'webinar',
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const result = await dispatch(createEvent(form));
    if (!result.error) {
      setForm({ title: '', description: '', date: '', time: '', venue: '', registrationLink: '', eventType: 'webinar' });
      onClose();
    }
    setLoading(false);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Create Event" size="lg">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Event Title *</label>
          <input name="title" value={form.title} onChange={handleChange} required placeholder="e.g. Annual Alumni Meetup 2025" className="input-field" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Event Type</label>
            <select name="eventType" value={form.eventType} onChange={handleChange} className="input-field capitalize">
              {EVENT_TYPES.map((t) => <option key={t} className="capitalize">{t}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Venue / Platform</label>
            <input name="venue" value={form.venue} onChange={handleChange} placeholder="e.g. Zoom, College Auditorium" className="input-field" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Date *</label>
            <input type="date" name="date" value={form.date} onChange={handleChange} required className="input-field" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Time</label>
            <input type="time" name="time" value={form.time} onChange={handleChange} className="input-field" />
          </div>
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Registration Link</label>
          <input name="registrationLink" value={form.registrationLink} onChange={handleChange} placeholder="https://..." type="url" className="input-field" />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Description *</label>
          <textarea name="description" value={form.description} onChange={handleChange} required rows={4} placeholder="Describe the event..." className="input-field resize-none" />
        </div>
        <div className="flex gap-3 pt-2">
          <button type="button" onClick={onClose} className="flex-1 btn-secondary">Cancel</button>
          <button type="submit" disabled={loading} className="flex-1 btn-primary">
            {loading ? 'Creating...' : 'Create Event'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default CreateEventModal;