
import { likesSelectors } from '../slices/likeSlice';

// Получить все лайки
export const selectAllLikes = likesSelectors.selectAll;

// Получить лайки конкретной публикации
export const selectLikesByPostId = (state, postId) => {
  return likesSelectors.selectAll(state).filter(
    (like) => like.postId === postId,
  );
};

// Получить количество лайков публикации
export const selectLikesCount = (state, postId) => {
  return selectLikesByPostId(state, postId).length;
};

// Проверить, поставил ли пользователь лайк
export const selectIsPostLiked = (state, postId, userId) => {
  return likesSelectors.selectAll(state).some(
    (like) => like.postId === postId && like.userId === userId,
  );
};

// Получить лайк по ID
export const selectLikeById = likesSelectors.selectById;
