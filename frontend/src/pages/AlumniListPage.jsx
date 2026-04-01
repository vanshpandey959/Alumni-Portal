import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FiUsers, FiSearch } from 'react-icons/fi';
import { fetchAlumni } from '../redux/slices/userSlice';
import AlumniCard from '../components/profile/AlumniCard';
import Spinner from '../components/common/Spinner';
import EmptyState from '../components/common/EmptyState';

const AlumniListPage = () => {
  const dispatch = useDispatch();
  const { alumni, loading, total, pages } = useSelector((state) => state.users);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 400);
    return () => clearTimeout(t);
  }, [search]);

  useEffect(() => {
    setCurrentPage(1);
    dispatch(fetchAlumni({ page: 1, limit: 12, ...(debouncedSearch && { search: debouncedSearch }) }));
  }, [dispatch, debouncedSearch]);

  const handlePageChange = (p) => {
    setCurrentPage(p);
    dispatch(fetchAlumni({ page: p, limit: 12, ...(debouncedSearch && { search: debouncedSearch }) }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-gray-900">Alumni Network</h1>
        <p className="text-sm text-gray-500">{total} alumni in the network</p>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name, company or role..."
          className="input-field pl-9"
        />
      </div>

      {/* Grid */}
      {loading ? (
        <Spinner />
      ) : alumni.length === 0 ? (
        <EmptyState
          icon={FiUsers}
          title="No alumni found"
          description={search ? 'Try a different search term.' : 'No alumni have joined yet.'}
        />
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {alumni.map((a) => <AlumniCard key={a._id} alumni={a} />)}
          </div>

          {/* Pagination */}
          {pages > 1 && (
            <div className="flex justify-center gap-2 pt-2">
              {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => handlePageChange(p)}
                  className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors ${
                    currentPage === p
                      ? 'bg-blue-600 text-white'
                      : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default AlumniListPage;