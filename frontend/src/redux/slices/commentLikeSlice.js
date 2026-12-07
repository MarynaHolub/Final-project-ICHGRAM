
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
  loadingByCommentId: {},
  loadedByCommentId: {},
  errorByCommentId: {},

  actionLoadingByCommentId: {},
  actionErrorByCommentId: {},
});

const commentLikeSlice = createSlice({
  name: 'commentLikes',
  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder

      // Получение лайков комментария
      .addCase(fetchCommentLikes.pending, (state, action) => {
        const commentId = action.meta.arg;

        state.loadingByCommentId[commentId] = true;
        state.errorByCommentId[commentId] = null;
      })
      .addCase(fetchCommentLikes.fulfilled, (state, action) => {
        const { commentId, likes } = action.payload;

        // Удаляем старые лайки этого комментария
        const oldLikeIds = state.ids.filter(
          (id) => state.entities[id]?.commentId === commentId,
        );

        commentLikesAdapter.removeMany(state, oldLikeIds);

        // Добавляем актуальные лайки
        commentLikesAdapter.upsertMany(state, likes);

        state.loadingByCommentId[commentId] = false;
        state.loadedByCommentId[commentId] = true;
      })
      .addCase(fetchCommentLikes.rejected, (state, action) => {
        const commentId = action.meta.arg;

        state.loadingByCommentId[commentId] = false;
        state.errorByCommentId[commentId] =
          action.payload || action.error.message;
      })

      // Добавление лайка
      .addCase(likeComment.pending, (state, action) => {
        const commentId = action.meta.arg;

        state.actionLoadingByCommentId[commentId] = true;
        state.actionErrorByCommentId[commentId] = null;
      })
      .addCase(likeComment.fulfilled, (state, action) => {
        const commentId = action.meta.arg;

        state.actionLoadingByCommentId[commentId] = false;

        commentLikesAdapter.addOne(state, action.payload);
      })
      .addCase(likeComment.rejected, (state, action) => {
        const commentId = action.meta.arg;

        state.actionLoadingByCommentId[commentId] = false;
        state.actionErrorByCommentId[commentId] =
          action.payload || action.error.message;
      })

      // Удаление лайка
      .addCase(unlikeComment.pending, (state, action) => {
        const commentId = action.meta.arg;

        state.actionLoadingByCommentId[commentId] = true;
        state.actionErrorByCommentId[commentId] = null;
      })
      .addCase(unlikeComment.fulfilled, (state, action) => {
        const commentId = action.meta.arg;

        state.actionLoadingByCommentId[commentId] = false;

        commentLikesAdapter.removeOne(state, action.payload._id);
      })
      .addCase(unlikeComment.rejected, (state, action) => {
        const commentId = action.meta.arg;

        state.actionLoadingByCommentId[commentId] = false;
        state.actionErrorByCommentId[commentId] =
          action.payload || action.error.message;
      });
  },
});

export const commentLikesSelectors = commentLikesAdapter.getSelectors(
  (state) => state.commentLikes,
);

export default commentLikeSlice.reducer;
