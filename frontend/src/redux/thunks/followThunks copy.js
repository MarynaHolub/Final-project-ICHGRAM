
import { createAsyncThunk } from '@reduxjs/toolkit';
import { follows } from '../../mock';

// Временно имитируем авторизованного пользователя
const currentUserId = 'user1';

// Получить все подписки
export const fetchFollows = createAsyncThunk(
  'follows/fetchFollows',
  async (_, thunkAPI) => {
    try {
      // Позже:
      // const response = await axios.get('/api/follows');
      // return response.data;

      return follows;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

// Подписаться на пользователя
export const followUser = createAsyncThunk(
  'follows/followUser',
  async (followingId, thunkAPI) => {
    try {
      // Позже:
      // const response = await axios.post('/api/follows', { followingId });
      // return response.data;

      const newFollow = {
        _id: `follow-${Date.now()}`,
        followerId: currentUserId,
        followingId,
        createdAt: new Date().toISOString(),
      };

      return newFollow;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

// Отписаться от пользователя
export const unfollowUser = createAsyncThunk(
  'follows/unfollowUser',
  async (followingId, thunkAPI) => {
    try {
      // Позже:
      // await axios.delete(`/api/follows/${followingId}`);
      // return followingId;

      return followingId;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);
