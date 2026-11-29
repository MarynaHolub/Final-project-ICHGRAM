import { createSelector } from '@reduxjs/toolkit';
import { postsSelectors } from '../slices/postSlice';

// HOME: публикации из ленты
export const selectFeedPosts = createSelector(
  [
    (state) => state.posts.feedPostIds,
    postsSelectors.selectEntities,
  ],
  (ids, entities) => ids.map((id) => entities[id])
);

// EXPLORE: публикации для исследования
export const selectExplorePosts = createSelector(
  [
    (state) => state.posts.explorePostIds,
    postsSelectors.selectEntities,
  ],
  (ids, entities) => ids.map((id) => entities[id])
);

// PROFILE: публикации конкретного пользователя
const EMPTY_ARRAY = [];
export const makeSelectUserPosts = (userId) =>
  createSelector(
    [
      postsSelectors.selectEntities,
      (state) => state.posts.userPostIds[userId] ?? EMPTY_ARRAY,
    ],
    (entities, ids) => ids.map((id) => entities[id])
  );

// SINGLE POST: одна публикация по ID
export const selectPostById = (state, postId) =>
  postsSelectors.selectById(state, postId);

// createSelector из Redux Toolkit - мемоизация селектора: результат пересчитывается только тогда, когда изменяются входные данные.