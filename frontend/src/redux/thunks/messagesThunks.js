// import axios from 'axios';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { messages } from '../../mock';

// Получить сообщения выбранного чата
export const fetchMessages = createAsyncThunk(
  'messages/fetchMessages',
  async (chatId, thunkAPI) => {
    try {
      // Позже:
      // const response = await axios.get(`/api/chats/${chatId}/messages`);
      // return response.data;

      const chatMessages = messages
        .filter((message) => message.chatId === chatId)
        .sort(
          (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
        );

      return chatMessages;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message,
      );
    }
  },
);