
import { createAsyncThunk } from '@reduxjs/toolkit';
import { comments } from '../../mock';

// Временно имитируем авторизованного пользователя
const currentUserId = 'user1';

// Получить комментарии конкретной публикации
export const fetchCommentsByPostId = createAsyncThunk(
  'comments/fetchCommentsByPostId',
  async (postId, thunkAPI) => {
    try {
      // Позже:
      // const response = await axios.get(`/api/posts/${postId}/comments`);
      // return response.data;

      const postComments = comments.filter(
        (comment) => comment.postId === postId,
      );

      return postComments;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

// Создать комментарий
export const createComment = createAsyncThunk(
  'comments/createComment',
  async ({ postId, text }, thunkAPI) => {
    try {
      // Позже:
      // const response = await axios.post(
      //   `/api/posts/${postId}/comments`,
      //   { text },
      // );
      // return response.data;

      const newComment = {
        _id: `comment-${Date.now()}`,
        postId,
        userId: currentUserId,
        text,
        createdAt: new Date().toISOString(),
      };

      return newComment;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);
