import { createAsyncThunk } from '@reduxjs/toolkit';
import { shuffleArray } from '../../utils/shuffleArray';
import api from '../../api/axios';

// Получить публикации пользователей, на которых подписан текущий пользователь
export const fetchFeedPosts = createAsyncThunk(
  'posts/fetchFeedPosts',
  async (_, thunkAPI) => {
    try {
      const response = await api.get('/posts/feed');
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message,
      );
    }
  },
);

// Получить публикации пользователей, на которых текущий пользователь не подписан
export const fetchExplorePosts = createAsyncThunk(
  'posts/fetchExplorePosts',
  async (_, thunkAPI) => {
    try {
      const response = await api.get('/posts/explore');
      return shuffleArray(response.data);
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message,
      );
    }
  },
  {
    condition: (_, { getState }) => {
      const { exploreLoading, exploreLoaded } = getState().posts;

      return !exploreLoading && !exploreLoaded;
    },
  },
);

// Получить публикации конкретного пользователя
export const fetchPostsByUserId = createAsyncThunk(
  'posts/fetchPostsByUserId',
  async (userId, thunkAPI) => {
    try {
      const response = await api.get(`/posts/user/${userId}`);
      console.log('POSTS BY USER:', response.data);

      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message,
      );
    }
  },
  {
    condition: (userId, { getState }) => {
      const { userPostsLoading, userPostIds } = getState().posts;

      return !userPostsLoading[userId] && !userPostIds[userId];
    },
  },
);

// Получить одну публикацию по ID
export const fetchPostById = createAsyncThunk(
  'posts/fetchPostById',
  async (postId, thunkAPI) => {
    try {
      const response = await api.get(`/posts/${postId}`);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message,
      );
    }
  },
);

export const createPost = createAsyncThunk(
  'posts/createPost',
  async ({ image, description }, thunkAPI) => {
    try {
      const response = await api.post('/posts', {
        image,
        description,
      });

      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message,
      );
    }
  },
);


// Редактирование публикации
export const updatePost = createAsyncThunk(
  'posts/updatePost',
  async ({ postId, data }, thunkAPI) => {
    try {
      const response = await api.patch(`/posts/${postId}`, data);

      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message,
      );
    }
  },
);

// Удаление публикации
export const deletePost = createAsyncThunk(
  'posts/deletePost',
  async (postId, thunkAPI) => {
    try {
      await api.delete(`/posts/${postId}`);

      // Backend возвращает только message,
      // поэтому возвращаем ID удалённой публикации
      return postId;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message,
      );
    }
  },
);


// if (state.loadingPostId !== action.meta.arg) return;  -  защищает Redux от ситуации, когда запрос старой публикации завершился позже запроса новой

// - Мы не передаём userId.
// - Мы не передаём following.
// - Мы не фильтруем публикации на Frontend.
// Backend самостоятельно определяет текущего пользователя по токену

// Backend:
// 1. Получает ID текущего пользователя из авторизационного middleware.
// 2. Получает список following.
// 3. Исключает публикации этих пользователей.
// 4. Возвращает публикации остальных авторов.
