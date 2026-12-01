
import { createAsyncThunk } from '@reduxjs/toolkit';
import { comments, posts as mockPosts } from '../../mock';

import { postsSelectors } from '../slices/postSlice';
import { addNotification } from '../slices/notificationSlice';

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

      // Ищем публикацию в Redux или mock
      const state = thunkAPI.getState();

      const post =
        postsSelectors.selectById(state, postId) ||
        mockPosts.find((item) => item._id === postId);

      // Создаём комментарий
      const newComment = {
        _id: `comment-${Date.now()}`,
        postId,
        userId: currentUserId,
        text,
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
            type: 'comment',
            postId,
            commentId: newComment._id,
            isRead: false,
            createdAt: new Date().toISOString(),
          }),
        );
      }

      return newComment;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

// commentId: newComment._id-Благодаря этому в будущем мы сможем не просто открыть публикацию, а перейти непосредственно к тому комментарию, который вызвал уведомление