import React, { useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FiImage, FiX, FiSend } from 'react-icons/fi';
import { createPost } from '../../redux/slices/postSlice';
import Avatar from '../common/Avatar';

const POST_TYPES = ['post', 'journey', 'blog', 'announcement'];

const CreatePost = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const [content, setContent] = useState('');
  const [postType, setPostType] = useState('post');
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const fileRef = useRef();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImage(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const removeImage = () => {
    setImage(null);
    setImagePreview(null);
    fileRef.current.value = '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    setLoading(true);
    const formData = new FormData();
    formData.append('content', content);
    formData.append('postType', postType);
    if (image) formData.append('image', image);
    await dispatch(createPost(formData));
    setContent('');
    setImage(null);
    setImagePreview(null);
    setPostType('post');
    setExpanded(false);
    setLoading(false);
  };

  return (
    <div className="card">
      <div className="flex items-start gap-3">
        <Avatar user={user} size="md" />
        <div className="flex-1">
          {!expanded ? (
            <button
              onClick={() => setExpanded(true)}
              className="w-full text-left bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-400 transition-colors"
            >
              Share your journey, insights or news...
            </button>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              {/* Post type selector */}
              <div className="flex gap-2 flex-wrap">
                {POST_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setPostType(type)}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-colors capitalize ${
                      postType === type
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>

              {/* Textarea */}
              <textarea
                autoFocus
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="What's on your mind? Share your experience, a blog post, or an announcement..."
                rows={4}
                className="input-field resize-none text-sm"
                maxLength={2000}
              />
              <div className="text-right text-xs text-gray-400">{content.length}/2000</div>

              {/* Image preview */}
              {imagePreview && (
                <div className="relative inline-block">
                  <img src={imagePreview} alt="Preview" className="max-h-48 rounded-xl object-cover" />
                  <button
                    type="button"
                    onClick={removeImage}
                    className="absolute top-2 right-2 bg-black/50 text-white rounded-full p-1 hover:bg-black/70"
                  >
                    <FiX size={14} />
                  </button>
                </div>
              )}

              {/* Actions */}
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => fileRef.current.click()}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <FiImage size={16} className="text-blue-500" /> Photo
                  </button>
                  <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => { setExpanded(false); setContent(''); setImagePreview(null); setImage(null); }}
                    className="px-4 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading || !content.trim()}
                    className="btn-primary flex items-center gap-2 py-1.5 text-sm"
                  >
                    <FiSend size={14} />
                    {loading ? 'Posting...' : 'Post'}
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreatePost;