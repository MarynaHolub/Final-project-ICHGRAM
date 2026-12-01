
import { createAsyncThunk } from '@reduxjs/toolkit';
import { likes, posts as mockPosts } from '../../mock.js';

import { postsSelectors } from '../slices/postSlice';
import { addNotification } from '../slices/notificationSlice';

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

      // Проверяем, не поставил ли пользователь лайк раньше
      const existingLike = likes.find(
        (like) => like.postId === postId && like.userId === currentUserId,
      );

      if (existingLike) {
        return thunkAPI.rejectWithValue('Вы уже поставили лайк');
      }

      // Ищем публикацию в Redux или mock
      const state = thunkAPI.getState();

      const post =
        postsSelectors.selectById(state, postId) ||
        mockPosts.find((item) => item._id === postId);

      // Создаём лайк
      const newLike = {
        _id: `like-${Date.now()}`,
        userId: currentUserId,
        postId,
        createdAt: new Date().toISOString(),
      };

      // Создаём уведомление для автора публикации
      // Не отправляем уведомление самому себе
      if (post && post.userId !== currentUserId) {
        thunkAPI.dispatch(
          addNotification({
            _id: `notification-${Date.now()}`,
            recipientId: post.userId,
            senderId: currentUserId,
            type: 'like',
            postId,
            commentId: null,
            isRead: false,
            createdAt: new Date().toISOString(),
          }),
        );
      }

      return newLike;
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
