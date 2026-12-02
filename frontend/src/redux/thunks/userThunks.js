import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { users as mockUsers } from '../../mock';

// Получить пользователя по ID
export const fetchUserById = createAsyncThunk(
  'users/fetchUserById',
  async (userId, thunkAPI) => {
    try {
      const response = await axios.get(`/api/users/${userId}`);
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
      // Позже, когда подключим Backend:
      // const response = await axios.get('/api/users');
      // return response.data;

      // Пока получаем пользователей из mock
      return mockUsers;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message,
      );
    }
  },
);
