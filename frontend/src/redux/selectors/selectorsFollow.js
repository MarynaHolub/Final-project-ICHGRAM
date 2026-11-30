
import { followsSelectors } from '../slices/followSlice';

// Получить все подписки
export const selectAllFollows = followsSelectors.selectAll;

// Получить количество подписчиков пользователя
export const selectFollowersCount = (state, userId) => {
  return followsSelectors
    .selectAll(state)
    .filter((follow) => follow.followingId === userId).length;
};

// Получить количество подписок пользователя
export const selectFollowingCount = (state, userId) => {
  return followsSelectors
    .selectAll(state)
    .filter((follow) => follow.followerId === userId).length;
};

// Проверить, подписан ли текущий пользователь на выбранного
export const selectIsFollowing = (state, currentUserId, targetUserId) => {
  return followsSelectors.selectAll(state).some(
    (follow) =>
      follow.followerId === currentUserId &&
      follow.followingId === targetUserId,
  );
};

// Получить подписки конкретного пользователя
export const selectUserFollowing = (state, userId) => {
  return followsSelectors.selectAll(state).filter(
    (follow) => follow.followerId === userId,
  );
};

// Получить подписчиков конкретного пользователя
export const selectUserFollowers = (state, userId) => {
  return followsSelectors.selectAll(state).filter(
    (follow) => follow.followingId === userId,
  );
};


// followerId === userId — считаем, на кого подписан пользователь.
// followingId === userId — считаем, кто подписан на пользователя.