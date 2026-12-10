import { createSlice, createEntityAdapter } from '@reduxjs/toolkit';
import {
  fetchUserById,
  fetchUsers,
  fetchUpdateUser,
} from '../thunks/userThunks';

const usersAdapter = createEntityAdapter({
  selectId: (user) => user._id,
});

const initialState = usersAdapter.getInitialState({
  loadingByUserId: {},
  loadedByUserId: {},
  errorByUserId: {},

  // Для fetchUsers оставляем отдельное состояние
  isLoading: false,
  isLoaded: false,
  error: null,
});

const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Получение пользователя по ID
      .addCase(fetchUserById.pending, (state, action) => {
        const userId = action.meta.arg;

        state.loadingByUserId[userId] = true;
        state.errorByUserId[userId] = null;
      })
      .addCase(fetchUserById.fulfilled, (state, action) => {
        const userId = action.meta.arg;

        state.loadingByUserId[userId] = false;
        state.loadedByUserId[userId] = true;
        state.errorByUserId[userId] = null;

        usersAdapter.upsertOne(state, action.payload);
      })
      .addCase(fetchUserById.rejected, (state, action) => {
        const userId = action.meta.arg;

        state.loadingByUserId[userId] = false;
        state.errorByUserId[userId] = action.payload || action.error.message;
      })

      // Получение всех пользователей
      .addCase(fetchUsers.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isLoaded = true;
        usersAdapter.setAll(state, action.payload);
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      // Обновление пользователя
      .addCase(fetchUpdateUser.fulfilled, (state, action) => {
        usersAdapter.upsertOne(state, action.payload);
      });
  },
});

export const {
  selectAll: selectAllUsers,
  selectById: selectUserById,
  selectIds: selectUserIds,
} = usersAdapter.getSelectors((state) => state.users);

export default userSlice.reducer;
