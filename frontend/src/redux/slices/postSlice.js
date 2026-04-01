import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';
import { toast } from 'react-toastify';

export const fetchPosts = createAsyncThunk('posts/fetchPosts', async (params = {}, { rejectWithValue }) => {
  try {
    const { page = 1, limit = 10, postType } = params;
    const query = new URLSearchParams({ page, limit, ...(postType && { postType }) }).toString();
    const res = await api.get(`/posts?${query}`);
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to load posts');
  }
});

export const createPost = createAsyncThunk('posts/createPost', async (formData, { rejectWithValue }) => {
  try {
    const res = await api.post('/posts', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data.post;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to create post');
  }
});

export const deletePost = createAsyncThunk('posts/deletePost', async (id, { rejectWithValue }) => {
  try {
    await api.delete(`/posts/${id}`);
    return id;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to delete post');
  }
});

export const likePost = createAsyncThunk('posts/likePost', async (id, { rejectWithValue }) => {
  try {
    const res = await api.post(`/posts/${id}/like`);
    return { id, ...res.data };
  } catch (err) {
    return rejectWithValue(err.response?.data?.message);
  }
});

export const addComment = createAsyncThunk('posts/addComment', async ({ id, content }, { rejectWithValue }) => {
  try {
    const res = await api.post(`/posts/${id}/comment`, { content });
    return { postId: id, comment: res.data.comment };
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to add comment');
  }
});

export const deleteComment = createAsyncThunk('posts/deleteComment', async ({ postId, commentId }, { rejectWithValue }) => {
  try {
    await api.delete(`/posts/${postId}/comment/${commentId}`);
    return { postId, commentId };
  } catch (err) {
    return rejectWithValue(err.response?.data?.message);
  }
});

const postSlice = createSlice({
  name: 'posts',
  initialState: {
    posts: [],
    loading: false,
    error: null,
    total: 0,
    page: 1,
    pages: 1,
  },
  reducers: {
    resetPosts: (state) => {
      state.posts = [];
      state.page = 1;
      state.pages = 1;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => { state.loading = true; })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = false;
        const { posts, total, page, pages } = action.payload;
        state.posts = page === 1 ? posts : [...state.posts, ...posts];
        state.total = total;
        state.page = page;
        state.pages = pages;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createPost.fulfilled, (state, action) => {
        state.posts.unshift(action.payload);
        toast.success('Post created successfully!');
      })
      .addCase(createPost.rejected, (_, action) => { toast.error(action.payload); })
      .addCase(deletePost.fulfilled, (state, action) => {
        state.posts = state.posts.filter((p) => p._id !== action.payload);
        toast.success('Post deleted');
      })
      .addCase(deletePost.rejected, (_, action) => { toast.error(action.payload); })
      .addCase(likePost.fulfilled, (state, action) => {
        const post = state.posts.find((p) => p._id === action.payload.id);
        if (post) post.likes = Array(action.payload.likes).fill(null);
      })
      .addCase(addComment.fulfilled, (state, action) => {
        const post = state.posts.find((p) => p._id === action.payload.postId);
        if (post) post.comments.push(action.payload.comment);
        toast.success('Comment added');
      })
      .addCase(deleteComment.fulfilled, (state, action) => {
        const post = state.posts.find((p) => p._id === action.payload.postId);
        if (post) post.comments = post.comments.filter((c) => c._id !== action.payload.commentId);
      });
  },
});

export const { resetPosts } = postSlice.actions;
export default postSlice.reducer;