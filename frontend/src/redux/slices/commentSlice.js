
import { createSlice, createEntityAdapter } from '@reduxjs/toolkit';

import { fetchCommentsByPostId, createComment } from '../thunks/commentThunks';

// Создаём adapter для комментариев
const commentsAdapter = createEntityAdapter({
  selectId: (comment) => comment._id,
});

const initialState = commentsAdapter.getInitialState({
  loadingByPostId: {},
  loadedByPostId: {},
  errorByPostId: {},

  createLoading: false,
  createError: null,
});

const commentSlice = createSlice({
  name: 'comments',
  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder

      // Получение комментариев публикации
      .addCase(fetchCommentsByPostId.pending, (state, action) => {
        const postId = action.meta.arg;

        state.loadingByPostId[postId] = true;
        state.errorByPostId[postId] = null;
      })
      .addCase(fetchCommentsByPostId.fulfilled, (state, action) => {
        const postId = action.meta.arg;

        commentsAdapter.upsertMany(state, action.payload);

        state.loadingByPostId[postId] = false;
        state.loadedByPostId[postId] = true;
      })
      .addCase(fetchCommentsByPostId.rejected, (state, action) => {
        const postId = action.meta.arg;

        state.loadingByPostId[postId] = false;
        state.errorByPostId[postId] = action.payload;
      })

      // Создание комментария
      .addCase(createComment.pending, (state) => {
        state.createLoading = true;
        state.createError = null;
      })
      .addCase(createComment.fulfilled, (state, action) => {
        state.createLoading = false;
        state.createError = null;

        const comment = action.payload;

        if (comment?._id && comment?.postId && comment?.userId) {
          commentsAdapter.addOne(state, comment);
        }
      })
      .addCase(createComment.rejected, (state, action) => {
        state.createLoading = false;
        state.createError = action.payload;
      });
  },
});

// Базовые selectors adapter
export const commentsSelectors = commentsAdapter.getSelectors(
  (state) => state.comments,
);

export default commentSlice.reducer;
