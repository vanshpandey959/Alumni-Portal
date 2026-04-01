import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FiCalendar, FiMapPin, FiExternalLink, FiClock, FiTrash2 } from 'react-icons/fi';
import { deleteEvent } from '../../redux/slices/eventSlice';
import ConfirmDialog from '../common/ConfirmDialog';
import { formatDate } from '../../utils/helpers';

const EventTypeColors = {
  webinar: 'bg-blue-100 text-blue-700',
  workshop: 'bg-purple-100 text-purple-700',
  meetup: 'bg-green-100 text-green-700',
  reunion: 'bg-yellow-100 text-yellow-700',
  seminar: 'bg-orange-100 text-orange-700',
  other: 'bg-gray-100 text-gray-700',
};

const EventCard = ({ event }) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const isAdmin = user?.role === 'admin';
  const isPast = new Date(event.date) < new Date();

  const handleDelete = async () => {
    await dispatch(deleteEvent(event._id));
    setConfirmDelete(false);
  };

  return (
    <>
      <div className={`card hover:shadow-md transition-shadow duration-200 ${isPast ? 'opacity-70' : ''}`}>
        {/* Image */}
        {event.image && (
          <img src={event.image} alt={event.title} className="w-full h-40 object-cover rounded-xl mb-3 -mt-1" />
        )}

        {/* Header */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className={`badge ${EventTypeColors[event.eventType] || EventTypeColors.other} capitalize`}>
                {event.eventType}
              </span>
              {isPast && <span className="badge bg-gray-100 text-gray-500">Past</span>}
            </div>
            <h3 className="font-semibold text-gray-900">{event.title}</h3>
          </div>
          {isAdmin && (
            <button onClick={() => setConfirmDelete(true)} className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors flex-shrink-0">
              <FiTrash2 size={15} />
            </button>
          )}
        </div>

        {/* Description */}
        <p className="text-sm text-gray-600 mt-2 line-clamp-2">{event.description}</p>

        {/* Meta */}
        <div className="flex flex-col gap-1 mt-3 text-xs text-gray-500">
          <span className="flex items-center gap-1.5">
            <FiCalendar size={13} className="text-blue-500" />
            {formatDate(event.date)}
            {event.time && ` at ${event.time}`}
          </span>
          <span className="flex items-center gap-1.5">
            <FiMapPin size={13} className="text-blue-500" />
            {event.venue}
          </span>
        </div>

        {/* CTA */}
        {event.registrationLink && !isPast && (
          <a
            href={event.registrationLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex items-center justify-center gap-1.5 btn-primary w-full text-sm py-2"
          >
            Register Now <FiExternalLink size={13} />
          </a>
        )}
        {isPast && (
          <div className="mt-4 text-center text-xs text-gray-400 py-2 bg-gray-50 rounded-lg">Event has ended</div>
        )}
      </div>

      <ConfirmDialog
        isOpen={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        onConfirm={handleDelete}
        title="Delete Event"
        message="Are you sure you want to delete this event?"
      />
    </>
  );
};

export default EventCard;