import { createSlice, createEntityAdapter } from '@reduxjs/toolkit';
import {
  fetchFeedPosts,
  fetchExplorePosts,
  fetchPostsByUserId,
  fetchPostById,
  createPost,
} from '../thunks/postThunks';

// createEntityAdapter- готовый инструмент из Redux Toolkit, который помогает организовать коллекцию объектов в нормализованном виде
const postsAdapter = createEntityAdapter({
  selectId: (post) => post._id, // наши публикации используют MongoDB _id, а адаптер по умолчанию ищет поле id
});

const initialState = postsAdapter.getInitialState({
  // Списки ID публикаций
  feedPostIds: [],
  explorePostIds: [],
  userPostIds: {},

  // Загрузка
  feedLoading: false,
  feedLoaded: false,
  exploreLoading: false,
  exploreLoaded: false,
  selectedPostLoading: false,

  // Ошибки
  feedError: null,
  exploreError: null,
  selectedPostError: null,

  // Состояние загрузки публикаций профилей
  // объекты? Чтобы можно было независимо отслеживать загрузку разных пользователей
  // пригодится, если пользователь быстро переключается между профилями
  userPostsLoading: {},
  userPostsError: {},

  loadingPostId: null,

  // Создание публикации
  createLoading: false,
  createError: null,
});

const postSlice = createSlice({
  name: 'posts',
  initialState,

  reducers: {
    clearPosts: () => initialState,
    clearUserPosts: (state, action) => {
      const userId = action.payload;

      if (userId) {
        delete state.userPostIds[userId];
        delete state.userPostsLoading[userId];
        delete state.userPostsError[userId];
      } else {
        state.userPostIds = {};
        state.userPostsLoading = {};
        state.userPostsError = {};
      }
    },
  },

  // upsertMany()	Добавить или обновить несколько публикаций
  // upsertOne()	Добавить или обновить одну публикацию
  // setAll()	Полностью заменить коллекцию
  // removeOne()	Удалить одну публикацию
  // removeMany()	Удалить несколько публикаций

  extraReducers: (builder) => {
    builder

      // HOME: публикации подписок
      .addCase(fetchFeedPosts.pending, (state) => {
        state.feedLoading = true;
        state.feedError = null;
      })
      .addCase(fetchFeedPosts.fulfilled, (state, action) => {
        state.feedLoading = false;
        state.feedLoaded = true;
        
        postsAdapter.upsertMany(state, action.payload);

        state.feedPostIds = action.payload.map((post) => post._id);
      })
      .addCase(fetchFeedPosts.rejected, (state, action) => {
        state.feedLoading = false;
        state.feedError = action.payload;
      })

      // EXPLORE: публикации неподписанных пользователей
      .addCase(fetchExplorePosts.pending, (state) => {
        state.exploreLoading = true;
        state.exploreError = null;
      })
      .addCase(fetchExplorePosts.fulfilled, (state, action) => {
        state.exploreLoading = false;
        state.exploreLoaded = true;

        postsAdapter.upsertMany(state, action.payload);

        state.explorePostIds = action.payload.map((post) => post._id);
      })
      .addCase(fetchExplorePosts.rejected, (state, action) => {
        state.exploreLoading = false;
        state.exploreError = action.payload;
      })

      // PROFILE: публикации конкретного пользователя
      .addCase(fetchPostsByUserId.pending, (state, action) => {
        const userId = action.meta.arg;

        state.userPostsLoading[userId] = true;
        state.userPostsError[userId] = null;
      })
      .addCase(fetchPostsByUserId.fulfilled, (state, action) => {
        const userId = action.meta.arg;

        postsAdapter.upsertMany(state, action.payload);

        state.userPostIds[userId] = action.payload.map((post) => post._id);

        state.userPostsLoading[userId] = false;
      })
      .addCase(fetchPostsByUserId.rejected, (state, action) => {
        const userId = action.meta.arg;

        state.userPostsLoading[userId] = false;
        state.userPostsError[userId] = action.payload;
      })

      // SINGLE POST: одна публикация по ID
      .addCase(fetchPostById.pending, (state, action) => {
        state.selectedPostLoading = true;
        state.selectedPostError = null;
        state.loadingPostId = action.meta.arg;
      })
      .addCase(fetchPostById.fulfilled, (state, action) => {
        if (state.loadingPostId !== action.meta.arg) return;

        postsAdapter.upsertOne(state, action.payload);

        state.selectedPostLoading = false;
        state.loadingPostId = null;
      })
      .addCase(fetchPostById.rejected, (state, action) => {
        if (state.loadingPostId !== action.meta.arg) return;

        state.selectedPostLoading = false;
        state.selectedPostError = action.payload;
        state.loadingPostId = null;
      })

      // CREATE: создание новой публикации
      .addCase(createPost.pending, (state) => {
        state.createLoading = true;
        state.createError = null;
      })

      .addCase(createPost.fulfilled, (state, action) => {
        state.createLoading = false;

        const newPost = action.payload;
        const { _id, userId } = newPost;

        // Добавляем публикацию в нормализованное хранилище
        postsAdapter.addOne(state, newPost);

        // Добавляем ID публикации в список постов автора
        if (!state.userPostIds[userId]) {
          state.userPostIds[userId] = [];
        }

        // Новая публикация будет первой в профиле
        state.userPostIds[userId] = [
          _id,
          ...state.userPostIds[userId].filter((id) => id !== _id),
        ];
      })

      .addCase(createPost.rejected, (state, action) => {
        state.createLoading = false;
        state.createError = action.payload || action.error.message;
      });
  },
});

// 4. Экспортируем actions
export const { clearUserPosts, clearPosts } = postSlice.actions;

// 5. Создаём базовые selectors адаптера
export const postsSelectors = postsAdapter.getSelectors((state) => state.posts);

export default postSlice.reducer;

// - createEntityAdapter организует хранилище.
// - upsertMany и upsertOne добавляют и обновляют данные.
// - getSelectors помогает получать данные из хранилища.
// адаптер — это инструмент Redux Toolkit для управления коллекцией публикаций.
