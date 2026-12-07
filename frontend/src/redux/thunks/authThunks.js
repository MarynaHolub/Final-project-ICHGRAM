import { createAsyncThunk } from '@reduxjs/toolkit';
// import axios from 'axios';
// import { API_URL } from '../../constants/api';
import api from '../../api/axios';

export const fetchLoginUser = createAsyncThunk(
  'auth/fetchLoginUser',
  async (data, { rejectWithValue }) => {
    try {
      // const response = await axios.post(`${API_URL}/api/auth/login`, data);
      const response = await api.post('/auth/login', data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Login failed');
    }
  },
);

export const fetchRegisterUser = createAsyncThunk(
  'auth/fetchRegisterUser',
  async (data, { rejectWithValue }) => {
    try {
      // const response = await axios.post(`${API_URL}/api/auth/register`, data);
      const response = await api.post('/auth/register', data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Register failed');
    }
  },
);

export const fetchForgotPassword = createAsyncThunk(
  'auth/fetchForgotPassword',
  async (data, { rejectWithValue }) => {
    try {
      // const response = await axios.post(`${API_URL}/forgot-password`, data);
      const response = await api.post('/auth/forgot-password', data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Operation failed');
    }
  },
);

export const fetchResetPassword = createAsyncThunk(
  'auth/fetchResetPassword',
  async (data, { rejectWithValue }) => {
    try {
      // const response = await axios.post(`${API_URL}/reset-password`, data);
      const response = await api.post('/auth/reset-password', data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Operation Reset failed');
    }
  },
);

export const fetchCurrentUser = createAsyncThunk(
  'auth/fetchCurrentUser',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/auth/me');
      return response.data.user;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Authentication failed',
      );
    }
  },
);

// // Обновление профиля пользователя
// export const fetchUpdateUser = createAsyncThunk(
//   'auth/fetchUpdateUser',
//   async ({ userId, userData }, { rejectWithValue }) => {
//     try {
//       const response = await api.patch(`/users/${userId}`, userData);
//       return response.data;
//     } catch (error) {
//       return rejectWithValue(
//         error.response?.data?.message || 'Failed to update profile',
//       );
//     }
//   },
// );