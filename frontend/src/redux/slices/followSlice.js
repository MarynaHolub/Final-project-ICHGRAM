import { createSlice } from '@reduxjs/toolkit';

import {
  fetchFollowers,
  fetchFollowing,
  fetchFollowStatus,
  followUser,
  unfollowUser,
} from '../thunks/followThunks';

const initialState = {
  followersByUser: {},
  followingByUser: {},
  followStatusByUser: {},

  // Загрузка статуса подписки
  loadingStatusByUser: {},
  loadedStatusByUser: {},
  statusErrorByUser: {},

  // Загрузка действий Follow/Unfollow
  actionLoadingByUser: {},
  actionErrorByUser: {},

  isLoading: false,
  error: null,
};

const followSlice = createSlice({
  name: 'follows',
  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder
      // Получить подписчиков пользователя
      .addCase(fetchFollowers.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchFollowers.fulfilled, (state, action) => {
        state.isLoading = false;

        const { userId, users } = action.payload;

        state.followersByUser[userId] = users;
      })
      .addCase(fetchFollowers.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      // Получить подписки пользователя
      .addCase(fetchFollowing.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchFollowing.fulfilled, (state, action) => {
        state.isLoading = false;

        const { userId, users } = action.payload;

        state.followingByUser[userId] = users;
      })
      .addCase(fetchFollowing.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      // Проверить статус подписки
      .addCase(fetchFollowStatus.pending, (state, action) => {
        const followingId = action.meta.arg;

        state.loadingStatusByUser[followingId] = true;
        state.statusErrorByUser[followingId] = null;
      })
      .addCase(fetchFollowStatus.fulfilled, (state, action) => {
        const { followingId, isFollowing } = action.payload;

        state.loadingStatusByUser[followingId] = false;
        state.loadedStatusByUser[followingId] = true;
        state.followStatusByUser[followingId] = isFollowing;
      })
      .addCase(fetchFollowStatus.rejected, (state, action) => {
        const followingId = action.meta.arg;

        state.loadingStatusByUser[followingId] = false;
        state.statusErrorByUser[followingId] = action.payload;
      })

      // Подписаться
      .addCase(followUser.pending, (state, action) => {
        const followingId = action.meta.arg;

        state.actionLoadingByUser[followingId] = true;
        state.actionErrorByUser[followingId] = null;
      })
      .addCase(followUser.fulfilled, (state, action) => {
        const { followerId, followingId } = action.payload;

        state.actionLoadingByUser[followingId] = false;
        state.followStatusByUser[followingId] = true;
        state.loadedStatusByUser[followingId] = true;

        if (!state.followingByUser[followerId]) {
          state.followingByUser[followerId] = [];
        }

        const alreadyFollowing = state.followingByUser[
          followerId
        ].some((user) => user._id === followingId);

        if (!alreadyFollowing) {
          state.followingByUser[followerId].push({
            _id: followingId,
          });
        }
      })
      .addCase(followUser.rejected, (state, action) => {
        const followingId = action.meta.arg;

        state.actionLoadingByUser[followingId] = false;
        state.actionErrorByUser[followingId] = action.payload;
      })

      // Отписаться
      .addCase(unfollowUser.pending, (state, action) => {
        const followingId = action.meta.arg;

        state.actionLoadingByUser[followingId] = true;
        state.actionErrorByUser[followingId] = null;
      })
      .addCase(unfollowUser.fulfilled, (state, action) => {
        const { followerId, followingId } = action.payload;

        state.actionLoadingByUser[followingId] = false;
        state.followStatusByUser[followingId] = false;
        state.loadedStatusByUser[followingId] = true;

        const followingUsers = state.followingByUser[followerId];

        if (followingUsers) {
          state.followingByUser[followerId] = followingUsers.filter(
            (user) => user._id !== followingId,
          );
        }
      })
      .addCase(unfollowUser.rejected, (state, action) => {
        const followingId = action.meta.arg;

        state.actionLoadingByUser[followingId] = false;
        state.actionErrorByUser[followingId] = action.payload;
      });
  },
});

export default followSlice.reducer;