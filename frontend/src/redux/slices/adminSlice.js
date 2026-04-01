import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';
import { toast } from 'react-toastify';

export const fetchAdminStats = createAsyncThunk('admin/fetchStats', async (_, { rejectWithValue }) => {
  try {
    const res = await api.get('/admin/stats');
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to load stats');
  }
});

export const fetchAllUsers = createAsyncThunk('admin/fetchUsers', async (params = {}, { rejectWithValue }) => {
  try {
    const query = new URLSearchParams(params).toString();
    const res = await api.get(`/admin/users?${query}`);
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message);
  }
});

export const deleteUser = createAsyncThunk('admin/deleteUser', async (id, { rejectWithValue }) => {
  try {
    await api.delete(`/admin/user/${id}`);
    return id;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message);
  }
});

export const toggleUserStatus = createAsyncThunk('admin/toggleUser', async (id, { rejectWithValue }) => {
  try {
    const res = await api.put(`/admin/user/${id}/toggle`);
    return { id, isActive: res.data.isActive };
  } catch (err) {
    return rejectWithValue(err.response?.data?.message);
  }
});

export const adminDeletePost = createAsyncThunk('admin/deletePost', async (id, { rejectWithValue }) => {
  try {
    await api.delete(`/admin/post/${id}`);
    return id;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message);
  }
});

const adminSlice = createSlice({
  name: 'admin',
  initialState: {
    stats: null,
    charts: null,
    users: [],
    loading: false,
    error: null,
    total: 0,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAdminStats.pending, (state) => { state.loading = true; })
      .addCase(fetchAdminStats.fulfilled, (state, action) => {
        state.loading = false;
        state.stats = action.payload.stats;
        state.charts = action.payload.charts;
      })
      .addCase(fetchAdminStats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchAllUsers.fulfilled, (state, action) => {
        state.users = action.payload.users;
        state.total = action.payload.total;
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.users = state.users.filter((u) => u._id !== action.payload);
        toast.success('User deleted');
      })
      .addCase(deleteUser.rejected, (_, action) => { toast.error(action.payload); })
      .addCase(toggleUserStatus.fulfilled, (state, action) => {
        const user = state.users.find((u) => u._id === action.payload.id);
        if (user) user.isActive = action.payload.isActive;
        toast.success(`User ${action.payload.isActive ? 'activated' : 'deactivated'}`);
      });
  },
});

export default adminSlice.reducer;