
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
  errorByPostId: {},
  actionLoading: false,
  actionError: null,
});

const likeSlice = createSlice({
  name: 'likes',
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder

      // Получение лайков публикации
      .addCase(fetchLikesByPostId.pending, (state, action) => {
        const postId = action.meta.arg;

        state.loadingByPostId[postId] = true;
        state.errorByPostId[postId] = null;
      })
      .addCase(fetchLikesByPostId.fulfilled, (state, action) => {
        const postId = action.meta.arg;

        likesAdapter.upsertMany(state, action.payload);

        state.loadingByPostId[postId] = false;
      })
      .addCase(fetchLikesByPostId.rejected, (state, action) => {
        const postId = action.meta.arg;

        state.loadingByPostId[postId] = false;
        state.errorByPostId[postId] = action.payload;
      })

      // Поставить лайк
      .addCase(likePost.pending, (state) => {
        state.actionLoading = true;
        state.actionError = null;
      })
      .addCase(likePost.fulfilled, (state, action) => {
        state.actionLoading = false;

        likesAdapter.addOne(state, action.payload);
      })
      .addCase(likePost.rejected, (state, action) => {
        state.actionLoading = false;
        state.actionError = action.payload;
      })

      // Убрать лайк
      .addCase(unlikePost.pending, (state) => {
        state.actionLoading = true;
        state.actionError = null;
      })
      .addCase(unlikePost.fulfilled, (state, action) => {
        state.actionLoading = false;

        const postId = action.payload;

        const like = Object.values(state.entities).find(
          (item) => item?.postId === postId && item?.userId === 'user1',
        );

        if (like) {
          likesAdapter.removeOne(state, like._id);
        }
      })
      .addCase(unlikePost.rejected, (state, action) => {
        state.actionLoading = false;
        state.actionError = action.payload;
      });
  },
});

export const likesSelectors = likesAdapter.getSelectors(
  (state) => state.likes,
);

export default likeSlice.reducer;


// Важный момент: сейчас likePost и unlikePost используют временный currentUserId = 'user1'.