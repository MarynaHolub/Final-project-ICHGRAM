import { createSelector } from '@reduxjs/toolkit';
import { commentsSelectors } from '../slices/commentSlice.js';

// Получить все комментарии
export const selectAllComments = commentsSelectors.selectAll;

// Получить комментарии конкретной публикации
export const selectCommentsByPostId = createSelector(
  [
    selectAllComments,
    (state, postId) => postId,
  ],
  (comments, postId) =>
    comments.filter((comment) => comment.postId === postId),
);

// Получить количество комментариев публикации
export const selectCommentsCount = createSelector(
  [selectCommentsByPostId],
  (comments) => comments.length,
);

// Получить комментарий по ID
export const selectCommentById = commentsSelectors.selectById;