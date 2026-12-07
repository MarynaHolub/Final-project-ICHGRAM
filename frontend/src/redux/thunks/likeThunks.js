
import { createAsyncThunk } from '@reduxjs/toolkit';

import api from '../../api/axios';

// Получить лайки публикации
export const fetchLikesByPostId = createAsyncThunk(
  'likes/fetchLikesByPostId',
  async (postId, thunkAPI) => {
    try {
      const response = await api.get(`/posts/${postId}/likes`);

      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message,
      );
    }
  },
  {
    // Не загружаем лайки повторно, если они уже загружены
    // или сейчас загружаются
    condition: (postId, { getState }) => {
      const state = getState().likes;

      return (
        !state.loadedByPostId[postId] &&
        !state.loadingByPostId[postId]
      );
    },
  },
);

// Поставить лайк
export const likePost = createAsyncThunk(
  'likes/likePost',
  async (postId, thunkAPI) => {
    try {
      const response = await api.post(`/posts/${postId}/likes`);

      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message,
      );
    }
  },
);

// Убрать лайк
export const unlikePost = createAsyncThunk(
  'likes/unlikePost',
  async (postId, thunkAPI) => {
    try {
      const response = await api.delete(`/posts/${postId}/likes`);

      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message,
      );
    }
  },
);
