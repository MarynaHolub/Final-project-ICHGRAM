import { createAsyncThunk } from '@reduxjs/toolkit';
import { commentLikes } from '../../mock';

const currentUserId = 'user1';

export const fetchCommentLikes = createAsyncThunk(
  'commentLikes/fetchCommentLikes',
  async (_, thunkAPI) => {
    try {
      // Позже: GET /api/comment-likes
      return commentLikes;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

export const likeComment = createAsyncThunk(
  'commentLikes/likeComment',
  async (commentId, thunkAPI) => {
    try {
      // Проверяем Redux state, а не исходный mock,
      // поскольку пользователь мог уже поставить лайк.
      const state = thunkAPI.getState();
      const existingLike = Object.values(state.commentLikes.entities).find(
        (like) =>
          like?.commentId === commentId && like?.userId === currentUserId,
      );

      if (existingLike) {
        return thunkAPI.rejectWithValue('Вы уже поставили лайк');
      }

      // Позже: POST /api/comments/${commentId}/likes
      return {
        _id: `comment-like-${Date.now()}`,
        userId: currentUserId,
        commentId,
        createdAt: new Date().toISOString(),
      };
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

export const unlikeComment = createAsyncThunk(
  'commentLikes/unlikeComment',
  async (commentId, thunkAPI) => {
    try {
      const state = thunkAPI.getState();

      const existingLike = Object.values(state.commentLikes.entities).find(
        (like) =>
          like?.commentId === commentId && like?.userId === currentUserId,
      );

      if (!existingLike) {
        return thunkAPI.rejectWithValue('Лайк не найден');
      }

      // Возвращаем ID конкретного лайка, чтобы удалить именно его.
      // Позже: DELETE /api/comments/${commentId}/likes
      return existingLike._id;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);