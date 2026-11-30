
import { createSlice, createEntityAdapter } from '@reduxjs/toolkit';

import {
  fetchFollows,
  followUser,
  unfollowUser,
} from '../thunks/followThunks';

// Создаём adapter для подписок
const followsAdapter = createEntityAdapter({
  selectId: (follow) => follow._id,
});

// Начальное состояние
const initialState = followsAdapter.getInitialState({
  isLoading: false,
  error: null,
  actionLoading: false,
});

const followSlice = createSlice({
  name: 'follows',
  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder

      // Получение всех подписок
      .addCase(fetchFollows.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchFollows.fulfilled, (state, action) => {
        state.isLoading = false;

        followsAdapter.setAll(state, action.payload);
      })
      .addCase(fetchFollows.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      // Подписка на пользователя
      .addCase(followUser.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
      })
      .addCase(followUser.fulfilled, (state, action) => {
        state.actionLoading = false;

        followsAdapter.addOne(state, action.payload);
      })
      .addCase(followUser.rejected, (state, action) => {
        state.actionLoading = false;
        state.error = action.payload;
      })

      // Отписка от пользователя
      .addCase(unfollowUser.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
      })
      .addCase(unfollowUser.fulfilled, (state, action) => {
        state.actionLoading = false;

        const followingId = action.payload;

        const follow = Object.values(state.entities).find(
          (item) => item?.followingId === followingId,
        );

        if (follow) {
          followsAdapter.removeOne(state, follow._id);
        }
      })
      .addCase(unfollowUser.rejected, (state, action) => {
        state.actionLoading = false;
        state.error = action.payload;
      });
  },
});

// Базовые selectors adapter
export const followsSelectors = followsAdapter.getSelectors(
  (state) => state.follows,
);

export default followSlice.reducer;


// setAll	Загружает все подписки
// addOne	Добавляет новую подписку
// removeOne	Удаляет подписку
// selectAll	Получает все подписки
// selectById	Получает подписку по ID

// unfollowUser.fulfilled ищет подписку по followingId. Это подходит для текущей имитации, где мы отписываемся от пользователя от имени одного currentUserId.