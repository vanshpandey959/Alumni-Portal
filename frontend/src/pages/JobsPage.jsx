import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FiBriefcase, FiPlus, FiSearch } from 'react-icons/fi';
import { fetchJobs } from '../redux/slices/jobSlice';
import JobCard from '../components/jobs/JobCard';
import CreateJobModal from '../components/jobs/CreateJobModal';
import Spinner from '../components/common/Spinner';
import EmptyState from '../components/common/EmptyState';

const JOB_TYPES = ['All', 'Full-time', 'Part-time', 'Internship', 'Contract', 'Remote'];

const JobsPage = () => {
  const dispatch = useDispatch();
  const { jobs, loading, total } = useSelector((state) => state.jobs);
  const { user } = useSelector((state) => state.auth);
  const [showCreate, setShowCreate] = useState(false);
  const [search, setSearch] = useState('');
  const [jobType, setJobType] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  // Debounce search
  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 400);
    return () => clearTimeout(t);
  }, [search]);

  useEffect(() => {
    const params = { page: 1, limit: 20 };
    if (debouncedSearch) params.search = debouncedSearch;
    if (jobType) params.jobType = jobType;
    dispatch(fetchJobs(params));
  }, [dispatch, debouncedSearch, jobType]);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Job Opportunities</h1>
          <p className="text-sm text-gray-500">{total} job{total !== 1 ? 's' : ''} posted by alumni</p>
        </div>
        {user?.role === 'alumni' && (
          <button onClick={() => setShowCreate(true)} className="btn-primary flex items-center gap-2">
            <FiPlus size={16} /> Post Job
          </button>
        )}
      </div>

      {/* Search + filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, company or location..."
            className="input-field pl-9"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {JOB_TYPES.map((t) => (
            <button
              key={t}
              onClick={() => setJobType(t === 'All' ? '' : t)}
              className={`px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors flex-shrink-0 ${
                (t === 'All' && !jobType) || jobType === t
                  ? 'bg-blue-600 text-white'
                  : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Jobs grid */}
      {loading ? (
        <Spinner />
      ) : jobs.length === 0 ? (
        <EmptyState
          icon={FiBriefcase}
          title="No jobs found"
          description={search ? 'Try a different search term.' : 'Alumni haven\'t posted jobs yet.'}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {jobs.map((job) => (
            <JobCard key={job._id} job={job} />
          ))}
        </div>
      )}

      <CreateJobModal isOpen={showCreate} onClose={() => setShowCreate(false)} />
    </div>
  );
};

export default JobsPage;