import { createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';
// import { users as mockUsers } from '../../mock';

// Получить пользователя по ID
export const fetchUserById = createAsyncThunk(
  'users/fetchUserById',
  async (userId, thunkAPI) => {
    try {
      // const response = await axios.get(`/api/users/${userId}`);
      const response = await api.get(`/users/${userId}`);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message,
      );
    }
  },
);

// Получить всех пользователей
export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async (_, thunkAPI) => {
    try {
      const response = await api.get('/users');
      return response.data;
      // return mockUsers;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message,
      );
    }
  },
);

// Обновить профиль пользователя
export const fetchUpdateUser = createAsyncThunk(
  'users/fetchUpdateUser',
  async ({ userId, userData }, thunkAPI) => {
    try {
      const response = await api.patch(`/users/${userId}`, userData);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message,
      );
    }
  },
);