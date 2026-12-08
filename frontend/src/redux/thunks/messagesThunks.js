
import { createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';

// Получить сообщения выбранного чата
export const fetchMessages = createAsyncThunk(
  'messages/fetchMessages',
  async (chatId, thunkAPI) => {
    try {
      const response = await api.get(`/chats/${chatId}/messages`);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message,
      );
    }
  },
);
