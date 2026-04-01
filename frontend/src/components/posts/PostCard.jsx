import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { FiHeart, FiMessageCircle, FiTrash2, FiMoreHorizontal, FiSend } from 'react-icons/fi';
import { likePost, deletePost, addComment, deleteComment } from '../../redux/slices/postSlice';
import Avatar from '../common/Avatar';
import ConfirmDialog from '../common/ConfirmDialog';
import { timeAgo, getRoleBadgeClass } from '../../utils/helpers';

const PostCard = ({ post }) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [showMenu, setShowMenu] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const isLiked = post.likes?.some((id) => id === user?._id || id?._id === user?._id);
  const isOwner = post.author?._id === user?._id;
  const isAdmin = user?.role === 'admin';
  const canDelete = isOwner || isAdmin;

  const handleLike = () => dispatch(likePost(post._id));

  const handleDelete = async () => {
    await dispatch(deletePost(post._id));
    setConfirmDelete(false);
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    setSubmitting(true);
    await dispatch(addComment({ id: post._id, content: commentText }));
    setCommentText('');
    setSubmitting(false);
  };

  const handleDeleteComment = (commentId) => {
    dispatch(deleteComment({ postId: post._id, commentId }));
  };

  const postTypeColors = {
    post: 'badge-blue', journey: 'badge-purple',
    blog: 'badge-green', announcement: 'badge-orange',
  };

  return (
    <>
      <div className="card animate-fade-in">
        {/* Post header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <Link to={`/profile/${post.author?._id}`}>
              <Avatar user={post.author} size="md" />
            </Link>
            <div>
              <div className="flex items-center gap-2">
                <Link to={`/profile/${post.author?._id}`} className="font-semibold text-gray-900 text-sm hover:text-blue-600">
                  {post.author?.name}
                </Link>
                <span className={`badge ${getRoleBadgeClass(post.author?.role)}`}>{post.author?.role}</span>
                {post.postType !== 'post' && (
                  <span className={`badge ${postTypeColors[post.postType]}`}>{post.postType}</span>
                )}
              </div>
              <p className="text-xs text-gray-400">
                {post.author?.company && `${post.author.company} · `}{timeAgo(post.createdAt)}
              </p>
            </div>
          </div>
          {canDelete && (
            <div className="relative">
              <button onClick={() => setShowMenu(!showMenu)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400">
                <FiMoreHorizontal size={18} />
              </button>
              {showMenu && (
                <div className="absolute right-0 top-full mt-1 bg-white border border-gray-100 rounded-xl shadow-lg w-36 py-1 z-10">
                  <button
                    onClick={() => { setConfirmDelete(true); setShowMenu(false); }}
                    className="flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 w-full"
                  >
                    <FiTrash2 size={14} /> Delete Post
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Content */}
        <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap mb-3">{post.content}</p>

        {/* Image */}
        {post.image && (
          <img src={post.image} alt="Post" className="w-full rounded-xl object-cover max-h-96 mb-3" />
        )}

        {/* Actions */}
        <div className="flex items-center gap-4 pt-3 border-t border-gray-100">
          <button
            onClick={handleLike}
            className={`flex items-center gap-1.5 text-sm transition-colors ${
              isLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'
            }`}
          >
            <FiHeart size={16} className={isLiked ? 'fill-current' : ''} />
            <span>{post.likes?.length || 0}</span>
          </button>
          <button
            onClick={() => setShowComments(!showComments)}
            className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-blue-600 transition-colors"
          >
            <FiMessageCircle size={16} />
            <span>{post.comments?.length || 0} Comments</span>
          </button>
        </div>

        {/* Comments section */}
        {showComments && (
          <div className="mt-3 border-t border-gray-100 pt-3 space-y-3">
            {/* Add comment */}
            <form onSubmit={handleComment} className="flex items-center gap-2">
              <Avatar user={user} size="xs" />
              <input
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Write a comment..."
                className="input-field flex-1 text-xs py-2"
              />
              <button
                type="submit"
                disabled={submitting || !commentText.trim()}
                className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                <FiSend size={14} />
              </button>
            </form>

            {/* Comments list */}
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {post.comments?.length === 0 && (
                <p className="text-xs text-gray-400 text-center py-2">No comments yet. Be first!</p>
              )}
              {post.comments?.map((comment) => (
                <div key={comment._id} className="flex items-start gap-2 group">
                  <Avatar user={comment.user} size="xs" />
                  <div className="flex-1 bg-gray-50 rounded-xl px-3 py-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-gray-800">{comment.user?.name}</span>
                      <div className="flex items-center gap-1">
                        <span className="text-xs text-gray-400">{timeAgo(comment.createdAt)}</span>
                        {(comment.user?._id === user?._id || isAdmin) && (
                          <button
                            onClick={() => handleDeleteComment(comment._id)}
                            className="opacity-0 group-hover:opacity-100 p-0.5 text-red-400 hover:text-red-600 transition-all"
                          >
                            <FiTrash2 size={11} />
                          </button>
                        )}
                      </div>
                    </div>
                    <p className="text-xs text-gray-700 mt-0.5">{comment.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <ConfirmDialog
        isOpen={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        onConfirm={handleDelete}
        title="Delete Post"
        message="Are you sure you want to delete this post? This action cannot be undone."
      />
    </>
  );
};

export default PostCard;