import { createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';

// Получить все чаты текущего пользователя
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

// Найти существующий чат или создать новый
export const getOrCreateChat = createAsyncThunk(
  'chats/getOrCreateChat',
  async (recipientId, thunkAPI) => {
    try {
      const response = await api.post('/chats', {
        recipientId,
      });

      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(   
        error.response?.data?.message || error.message,
      );
    }
  },
);

// rejectWithValue — передаёт ошибку в Redux.