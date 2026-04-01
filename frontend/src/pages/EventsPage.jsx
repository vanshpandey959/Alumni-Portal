import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FiCalendar, FiPlus } from 'react-icons/fi';
import { fetchEvents } from '../redux/slices/eventSlice';
import EventCard from '../components/events/EventCard';
import CreateEventModal from '../components/events/CreateEventModal';
import Spinner from '../components/common/Spinner';
import EmptyState from '../components/common/EmptyState';

const EventsPage = () => {
  const dispatch = useDispatch();
  const { events, loading, total } = useSelector((state) => state.events);
  const { user } = useSelector((state) => state.auth);
  const [showCreate, setShowCreate] = useState(false);
  const [filter, setFilter] = useState('upcoming');
  const [page,setPage] = useState(1);

  useEffect(() => {
    dispatch(fetchEvents({ page, limit: 5, upcoming: filter === 'upcoming' }));
  }, [dispatch, page, filter]);

  // useEffect(() => {
  //   setPage(1);
  // },[filter])

  // useEffect(() => {
  //   const 
  // })

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Events</h1>
          <p className="text-sm text-gray-500">{total} event{total !== 1 ? 's' : ''} available</p>
        </div>
        {user?.role === 'admin' && (
          <button onClick={() => setShowCreate(true)} className="btn-primary flex items-center gap-2">
            <FiPlus size={16} /> Create Event
          </button>
        )}
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2">
        {['upcoming', 'all'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
              filter === f ? 'bg-blue-600 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
            }`}
          >
            {f === 'upcoming' ? '🗓 Upcoming' : '📋 All Events'}
          </button>
        ))}
      </div>

      {/* Events grid */}
      {loading ? (
        <Spinner />
      ) : events.length === 0 ? (
        <EmptyState
          icon={FiCalendar}
          title={filter === 'upcoming' ? 'No upcoming events' : 'No events yet'}
          description={user?.role === 'admin' ? 'Create an event to get started.' : 'Check back soon!'}
          action={user?.role === 'admin' ? (
            <button onClick={() => setShowCreate(true)} className="btn-primary mt-2">
              Create First Event
            </button>
          ) : null}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {events.map((event) => <EventCard key={event._id} event={event} />)}
        </div>
      )}

      <CreateEventModal isOpen={showCreate} onClose={() => setShowCreate(false)} />
    </div>
  );
};

export default EventsPage;