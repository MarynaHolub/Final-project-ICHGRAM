import { createSlice, createEntityAdapter } from '@reduxjs/toolkit';

import {
  fetchCommentLikes,
  likeComment,
  unlikeComment,
} from '../thunks/commentLikeThunks';

const commentLikesAdapter = createEntityAdapter({
  selectId: (commentLike) => commentLike._id,
});

const initialState = commentLikesAdapter.getInitialState({
  isLoading: false,
  error: null,
  actionLoading: false,
  actionError: null,
});

const commentLikeSlice = createSlice({
  name: 'commentLikes',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Получение лайков
      .addCase(fetchCommentLikes.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchCommentLikes.fulfilled, (state, action) => {
        state.isLoading = false;
        commentLikesAdapter.setAll(state, action.payload);
      })
      .addCase(fetchCommentLikes.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      })

      // Добавление лайка
      .addCase(likeComment.pending, (state) => {
        state.actionLoading = true;
        state.actionError = null;
      })
      .addCase(likeComment.fulfilled, (state, action) => {
        state.actionLoading = false;
        commentLikesAdapter.addOne(state, action.payload);
      })
      .addCase(likeComment.rejected, (state, action) => {
        state.actionLoading = false;
        state.actionError = action.payload || action.error.message;
      })

      // Удаление лайка
      .addCase(unlikeComment.pending, (state) => {
        state.actionLoading = true;
        state.actionError = null;
      })
      .addCase(unlikeComment.fulfilled, (state, action) => {
        state.actionLoading = false;
        commentLikesAdapter.removeOne(state, action.payload);
      })
      .addCase(unlikeComment.rejected, (state, action) => {
        state.actionLoading = false;
        state.actionError = action.payload || action.error.message;
      });
  },
});

export const commentLikesSelectors = commentLikesAdapter.getSelectors(
  (state) => state.commentLikes,
);

export default commentLikeSlice.reducer;