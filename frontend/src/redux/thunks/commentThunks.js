import { createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';

// Получить комментарии публикации
export const fetchCommentsByPostId = createAsyncThunk(
  'comments/fetchCommentsByPostId',
  async (postId, thunkAPI) => {
    try {
      const response = await api.get(`/posts/${postId}/comments`);

      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message,
      );
    }
  },
);

// Создать комментарий
export const createComment = createAsyncThunk(
  'comments/createComment',
  async ({ postId, text }, thunkAPI) => {
    try {
      const response = await api.post(`/posts/${postId}/comments`, {
        text,
      });

      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message,
      );
    }
  },
);