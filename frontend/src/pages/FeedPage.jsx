import React, { useEffect, useState, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FiFileText, FiRefreshCw } from 'react-icons/fi';
import { fetchPosts, resetPosts } from '../redux/slices/postSlice';
import PostCard from '../components/posts/PostCard';
import CreatePost from '../components/posts/CreatePost';
import Spinner from '../components/common/Spinner';
import EmptyState from '../components/common/EmptyState';

const POST_FILTERS = [
  { label: 'All', value: '' },
  { label: 'Posts', value: 'post' },
  { label: 'Journeys', value: 'journey' },
  { label: 'Blogs', value: 'blog' },
  { label: 'Announcements', value: 'announcement' },
];

const FeedPage = () => {
  const dispatch = useDispatch();
  const { posts, loading, page, pages } = useSelector((state) => state.posts);
  const { user } = useSelector((state) => state.auth);
  const [activeFilter, setActiveFilter] = useState('');

  const loadPosts = useCallback((pageNum = 1, filter = activeFilter) => {
    dispatch(fetchPosts({ page: pageNum, limit: 10, ...(filter && { postType: filter }) }));
  }, [dispatch, activeFilter]);

  useEffect(() => {
    dispatch(resetPosts());
    loadPosts(1, activeFilter);
  }, [activeFilter]);

  const handleLoadMore = () => {
    if (page < pages) loadPosts(page + 1);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Home Feed</h1>
          <p className="text-sm text-gray-500">Stories, insights and announcements</p>
        </div>
        <button
          onClick={() => { dispatch(resetPosts()); loadPosts(1, activeFilter); }}
          className="p-2 rounded-xl hover:bg-gray-100 text-gray-500 transition-colors"
          title="Refresh"
        >
          <FiRefreshCw size={18} />
        </button>
      </div>

      {/* Create post (alumni only) */}
      {(user?.role === 'alumni' || user?.role === 'admin') && <CreatePost />}

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {POST_FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => setActiveFilter(f.value)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors flex-shrink-0 ${
              activeFilter === f.value
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
            }`}
          > 
            {f.label}
          </button>
        ))}
      </div>

      {/* Posts */}
      {loading && posts.length === 0 ? (
        <Spinner />
      ) : posts.length === 0 ? (
        <EmptyState
          icon={FiFileText}
          title="No posts yet"
          description={user?.role === 'alumni' ? 'Be the first to share something!' : 'Check back soon for posts from alumni.'}
        />
      ) : (
        <>
          <div className="space-y-4">
            {posts.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>

          {/* Load more */}
          {page < pages && (
            <div className="text-center pb-4">
              <button
                onClick={handleLoadMore}
                disabled={loading}
                className="btn-secondary px-8"
              >
                {loading ? 'Loading...' : 'Load More'}
              </button>
            </div>
          )}

          {page >= pages && posts.length > 0 && (
            <p className="text-center text-sm text-gray-400 pb-4">You've reached the end 🎉</p>
          )}
        </>
      )}
    </div>
  );
};

export default FeedPage;