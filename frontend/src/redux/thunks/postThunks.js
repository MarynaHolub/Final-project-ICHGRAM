// import axios from 'axios';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { posts } from '../../mock';
import { shuffleArray } from '../../utils/shuffleArray';

// Временно имитируем авторизованного пользователя
const currentUserId = 'user1';

// Временно имитируем подписки текущего пользователя
const followingIds = ['user2', 'user3'];

// Получить публикации пользователей, на которых подписан текущий пользователь
export const fetchFeedPosts = createAsyncThunk(
  'posts/fetchFeedPosts',
  async (_, thunkAPI) => {
    try {
      // const response = await axios.get('/api/posts/feed');
      // return response.data;

      const feedPosts = posts.filter((post) =>
        followingIds.includes(post.userId),
      );
      return feedPosts;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message,
      );
    }
  },
);

// Получить публикации пользователей, на которых текущий пользователь не подписан
// export const fetchExplorePosts = createAsyncThunk(
//   'posts/fetchExplorePosts',
//   async (_, thunkAPI) => {
//     try {
//       // const response = await axios.get('/api/posts/explore');
//       // return response.data;

//       const explorePosts = posts.filter(
//         (post) =>
//           post.userId !== currentUserId && !followingIds.includes(post.userId),
//       );
//       return explorePosts;
//     } catch (error) {
//       return thunkAPI.rejectWithValue(
//         error.response?.data?.message || error.message,
//       );
//     }
//   },
// );

// Получить публикации пользователей, на которых текущий пользователь не подписан
export const fetchExplorePosts = createAsyncThunk(
  'posts/fetchExplorePosts',
  async (_, thunkAPI) => {
    try {
      // Позже:
      // const response = await axios.get('/api/posts/explore');
      // return response.data;

      // Получаем текущее состояние Redux
      const state = thunkAPI.getState();

      // Получаем подписки текущего пользователя
      const followingIds = Object.values(state.follows.entities)
        .filter((follow) => follow?.followerId === currentUserId)
        .map((follow) => follow.followingId);

      // Исключаем собственные публикации и публикации подписок
      const explorePosts = posts.filter(
        (post) =>
          post.userId !== currentUserId && !followingIds.includes(post.userId),
      );

      // Перемешиваем публикации
      return shuffleArray(explorePosts);
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message,
      );
    }
  },
);

// Получить публикации конкретного пользователя
export const fetchPostsByUserId = createAsyncThunk(
  'posts/fetchPostsByUserId',
  async (userId, thunkAPI) => {
    try {
      // const response = await axios.get(`/api/users/${userId}/posts`);
      // return response.data;

      const userPosts = posts.filter((post) => post.userId === userId);
      return userPosts;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message,
      );
    }
  },
);

// Получить одну публикацию по ID
export const fetchPostById = createAsyncThunk(
  'posts/fetchPostById',
  async (postId, thunkAPI) => {
    try {
      // const response = await axios.get(`/api/posts/${postId}`);
      // return response.data;

      const post = posts.find((post) => post._id === postId);
      if (!post) {
        return thunkAPI.rejectWithValue('Публикация не найдена');
      }
      return post;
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
      // Позже здесь будет запрос к Backend:
      // const response = await axios.post('/api/posts', formData);
      // return response.data;

      // Получаем текущего авторизованного пользователя
      const state = thunkAPI.getState();
      const currentUser = state.auth.user;

      if (!currentUser) {
        return thunkAPI.rejectWithValue('User is not authorized');
      }

      // Временно имитируем создание публикации
      const newPost = {
        _id: `post-${Date.now()}`,
        userId: currentUser._id,
        image,
        description,
        createdAt: new Date().toISOString(),
      };

      return newPost;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message,
      );
    }
  },
);

// - Мы не передаём userId.
// - Мы не передаём following.
// - Мы не фильтруем публикации на Frontend.
// Backend самостоятельно определяет текущего пользователя по токену

// Backend:
// 1. Получает ID текущего пользователя из авторизационного middleware.
// 2. Получает список following.
// 3. Исключает публикации этих пользователей.
// 4. Возвращает публикации остальных авторов.
