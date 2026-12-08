
import { createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';

export const fetchChats = createAsyncThunk(
  'chats/fetchChats',
  async (_, thunkAPI) => {
    try {
      const response = await api.get('/chats');

      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message,
      );
    }
  },
);
