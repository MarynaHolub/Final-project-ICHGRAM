
import { createAsyncThunk } from '@reduxjs/toolkit';
import { likes } from '../../mock';

// Временно имитируем авторизованного пользователя
const currentUserId = 'user1';

// Получить лайки публикации
export const fetchLikesByPostId = createAsyncThunk(
  'likes/fetchLikesByPostId',
  async (postId, thunkAPI) => {
    try {
      // Позже:
      // const response = await axios.get(`/api/posts/${postId}/likes`);
      // return response.data;

      return likes.filter((like) => like.postId === postId);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

// Поставить лайк
export const likePost = createAsyncThunk(
  'likes/likePost',
  async (postId, thunkAPI) => {
    try {
      // Позже:
      // const response = await axios.post(`/api/posts/${postId}/likes`);
      // return response.data;

      const existingLike = likes.find(
        (like) => like.postId === postId && like.userId === currentUserId,
      );

      if (existingLike) {
        return thunkAPI.rejectWithValue('Вы уже поставили лайк');
      }

      return {
        _id: `like-${Date.now()}`,
        userId: currentUserId,
        postId,
        createdAt: new Date().toISOString(),
      };
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

// Убрать лайк
export const unlikePost = createAsyncThunk(
  'likes/unlikePost',
  async (postId, thunkAPI) => {
    try {
      // Позже:
      // await axios.delete(`/api/posts/${postId}/likes`);

      return postId;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);
