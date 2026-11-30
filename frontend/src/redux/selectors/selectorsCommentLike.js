import { commentLikesSelectors } from '../slices/commentLikeSlice';

// Все лайки комментариев
export const selectAllCommentLikes = commentLikesSelectors.selectAll;

// Все лайки конкретного комментария
export const selectCommentLikesByCommentId = (state, commentId) =>
  commentLikesSelectors.selectAll(state).filter(
    (like) => like.commentId === commentId,
  );

// Количество лайков конкретного комментария
export const selectCommentLikesCount = (state, commentId) =>
  selectCommentLikesByCommentId(state, commentId).length;

// Проверяем, поставил ли пользователь лайк комментарию
export const selectIsCommentLiked = (state, commentId, userId) =>
  commentLikesSelectors.selectAll(state).some(
    (like) => like.commentId === commentId && like.userId === userId,
  );

// Получаем лайк по его ID
export const selectCommentLikeById = commentLikesSelectors.selectById;