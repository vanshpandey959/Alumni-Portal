import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';
import { toast } from 'react-toastify';
import { updateUser } from './authSlice';

export const fetchAlumni = createAsyncThunk('users/fetchAlumni', async (params = {}, { rejectWithValue }) => {
  try {
    const query = new URLSearchParams(params).toString();
    const res = await api.get(`/users/alumni?${query}`);
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message);
  }
});

export const fetchUserProfile = createAsyncThunk('users/fetchProfile', async (id, { rejectWithValue }) => {
  try {
    const res = await api.get(`/users/profile/${id}`);
    return res.data.user;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to load profile');
  }
});

export const updateProfile = createAsyncThunk('users/updateProfile', async (formData, { dispatch, rejectWithValue }) => {
  try {
    const res = await api.put('/users/profile/update', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    dispatch(updateUser(res.data.user));
    toast.success('Profile updated successfully!');
    return res.data.user;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to update profile');
  }
});

const userSlice = createSlice({
  name: 'users',
  initialState: {
    alumni: [],
    viewedProfile: null,
    loading: false,
    error: null,
    total: 0,
    pages: 1,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAlumni.pending, (state) => { state.loading = true; })
      .addCase(fetchAlumni.fulfilled, (state, action) => {
        state.loading = false;
        state.alumni = action.payload.alumni;
        state.total = action.payload.total;
        state.pages = action.payload.pages;
      })
      .addCase(fetchAlumni.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchUserProfile.pending, (state) => { state.loading = true; state.viewedProfile = null; })
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.viewedProfile = action.payload;
      })
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateProfile.rejected, (_, action) => { toast.error(action.payload); });
  },
});

export default userSlice.reducer;