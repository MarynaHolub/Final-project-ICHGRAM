// import axios from 'axios';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { chats } from '../../mock';

// Временно имитируем авторизованного пользователя
const currentUserId = 'user1';

// Получить чаты текущего пользователя
export const fetchChats = createAsyncThunk(
  'chats/fetchChats',
  async (_, thunkAPI) => {
    try {
      // Позже:
      // const response = await axios.get('/api/chats');
      // return response.data;

      // Получаем чаты, в которых участвует текущий пользователь
      const userChats = chats.filter((chat) =>
        chat.participants.includes(currentUserId),
      );

      // Сортируем по дате последнего обновления
      return userChats.sort(
        (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt),
      );
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message,
      );
    }
  },
);