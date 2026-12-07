
import { createSlice, createEntityAdapter } from '@reduxjs/toolkit';

import {
  fetchLikesByPostId,
  likePost,
  unlikePost,
} from '../thunks/likeThunks';

const likesAdapter = createEntityAdapter({
  selectId: (like) => like._id,
});

const initialState = likesAdapter.getInitialState({
  loadingByPostId: {},
  loadedByPostId: {},
  errorByPostId: {},

  actionLoadingByPostId: {},
  actionErrorByPostId: {},
});

const likeSlice = createSlice({
  name: 'likes',
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder

      // Получить лайки публикации
      .addCase(fetchLikesByPostId.pending, (state, action) => {
        const postId = action.meta.arg;

        state.loadingByPostId[postId] = true;
        state.errorByPostId[postId] = null;
      })
      .addCase(fetchLikesByPostId.fulfilled, (state, action) => {
        const postId = action.meta.arg;

        // Удаляем старые лайки этого поста
        const oldLikeIds = state.ids.filter(
          (id) => state.entities[id]?.postId === postId,
        );

        likesAdapter.removeMany(state, oldLikeIds);

        // Добавляем актуальные лайки
        likesAdapter.upsertMany(state, action.payload);

        state.loadingByPostId[postId] = false;
        state.loadedByPostId[postId] = true;
      })
      .addCase(fetchLikesByPostId.rejected, (state, action) => {
        const postId = action.meta.arg;

        state.loadingByPostId[postId] = false;
        state.errorByPostId[postId] =
          action.payload || action.error.message;
      })

      // Поставить лайк
      .addCase(likePost.pending, (state, action) => {
        const postId = action.meta.arg;

        state.actionLoadingByPostId[postId] = true;
        state.actionErrorByPostId[postId] = null;
      })
      .addCase(likePost.fulfilled, (state, action) => {
        const postId = action.meta.arg;

        state.actionLoadingByPostId[postId] = false;

        likesAdapter.addOne(state, action.payload);
      })
      .addCase(likePost.rejected, (state, action) => {
        const postId = action.meta.arg;

        state.actionLoadingByPostId[postId] = false;
        state.actionErrorByPostId[postId] =
          action.payload || action.error.message;
      })

      // Убрать лайк
      .addCase(unlikePost.pending, (state, action) => {
        const postId = action.meta.arg;

        state.actionLoadingByPostId[postId] = true;
        state.actionErrorByPostId[postId] = null;
      })
      .addCase(unlikePost.fulfilled, (state, action) => {
        const postId = action.meta.arg;

        state.actionLoadingByPostId[postId] = false;

        likesAdapter.removeOne(state, action.payload._id);
      })
      .addCase(unlikePost.rejected, (state, action) => {
        const postId = action.meta.arg;

        state.actionLoadingByPostId[postId] = false;
        state.actionErrorByPostId[postId] =
          action.payload || action.error.message;
      });
  },
});

export const likesSelectors = likesAdapter.getSelectors(
  (state) => state.likes,
);

export default likeSlice.reducer;
