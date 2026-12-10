const EMPTY_ARRAY = [];

export const selectFollowersByUserId = (state, userId) =>
  state.follows.followersByUser[userId] ?? EMPTY_ARRAY;

export const selectFollowingByUserId = (state, userId) =>
  state.follows.followingByUser[userId] ?? EMPTY_ARRAY;

export const selectFollowStatus = (state, userId) =>
  state.follows.followStatusByUser[userId] ?? false;

export const selectFollowsLoading = (state) =>
  state.follows.isLoading;

export const selectFollowActionLoading = (state, userId) =>
  Boolean(state.follows.actionLoadingByUser[userId]);

export const selectFollowsError = (state) =>
  state.follows.error;


export const selectFollowStatusLoaded = (state, userId) =>
  Boolean(state.follows.loadedStatusByUser[userId]);

export const selectFollowStatusLoading = (state, userId) =>
  Boolean(state.follows.loadingStatusByUser[userId]);

