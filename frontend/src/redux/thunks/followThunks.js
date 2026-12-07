
import { createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';

// Получить подписчиков пользователя
export const fetchFollowers = createAsyncThunk(
  'follows/fetchFollowers',
  async (userId, thunkAPI) => {
    try {
      const response = await api.get(
        `/follows/users/${userId}/followers`,
      );
      console.log('FETCH FOLLOWERS:', response.data);
      return {
        userId,
        users: response.data.map((follow) => follow.followerId),
      };
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message,
      );
    }
  },
);

// Получить список подписок пользователя
export const fetchFollowing = createAsyncThunk(
  'follows/fetchFollowing',
  async (userId, thunkAPI) => {
    try {
      const response = await api.get(
        `/follows/users/${userId}/following`,
      );
      console.log('FETCH FOLLOWING:', response.data);
      return {
        userId,
        users: response.data.map((follow) => follow.followingId),
      };
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message,
      );
    }
  },
);

// Проверить, подписан ли текущий пользователь
export const fetchFollowStatus = createAsyncThunk(
  'follows/fetchFollowStatus',
  async (followingId, thunkAPI) => {
    try {
      const response = await api.get(
        `/follows/${followingId}/status`,
      );

      return {
        followingId,
        isFollowing: response.data.isFollowing,
      };
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message,
      );
    }
  },
  {
    condition: (followingId, { getState }) => {
      const state = getState().follows;

      return (
        !state.loadedStatusByUser[followingId] &&
        !state.loadingStatusByUser[followingId]
      );
    },
  },
);

// Подписаться на пользователя
export const followUser = createAsyncThunk(
  'follows/followUser',
  async (followingId, thunkAPI) => {
    try {
      const response = await api.post('/follows', { followingId });

      return {
        followerId: response.data.followerId,
        followingId: response.data.followingId,
      };
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message,
      );
    }
  },
);

// Отписаться от пользователя
export const unfollowUser = createAsyncThunk(
  'follows/unfollowUser',
  async (followingId, thunkAPI) => {
    try {
      await api.delete(`/follows/${followingId}`);

      const state = thunkAPI.getState();

      return {
        followerId: state.auth.user._id,
        followingId,
      };
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message,
      );
    }
  },
);


// - loadedStatusByUser показывает, получали ли мы уже ответ от сервера;
// - loadingStatusByUser показывает, выполняется ли запрос прямо сейчас;
// - повторный запрос не отправляется, если статус уже загружен или ещё загружается.
// Важно: false в followStatusByUser — это тоже полноценный загруженный результат. Поэтому отдельно храним признак loaded.