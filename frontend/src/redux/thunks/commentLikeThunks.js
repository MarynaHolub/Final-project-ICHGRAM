
import { createAsyncThunk } from '@reduxjs/toolkit';

import api from '../../api/axios';

// Получить лайки конкретного комментария
export const fetchCommentLikes = createAsyncThunk(
  'commentLikes/fetchCommentLikes',
  async (commentId, thunkAPI) => {
    try {
      const response = await api.get(`/comments/${commentId}/likes`);

      return {
        commentId,
        likes: response.data,
      };
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message,
      );
    }
  },
);

// Поставить лайк комментарию
export const likeComment = createAsyncThunk(
  'commentLikes/likeComment',
  async (commentId, thunkAPI) => {
    try {
      const response = await api.post(`/comments/${commentId}/likes`);

      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message,
      );
    }
  },
);

// Убрать лайк с комментария
export const unlikeComment = createAsyncThunk(
  'commentLikes/unlikeComment',
  async (commentId, thunkAPI) => {
    try {
      const response = await api.delete(`/comments/${commentId}/likes`);

      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message,
      );
    }
  },
);
