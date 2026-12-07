import { createSlice, createEntityAdapter } from '@reduxjs/toolkit';
import { fetchUserById, fetchUsers, fetchUpdateUser } from '../thunks/userThunks';
// import { fetchUserById, fetchUpdateUser } from '../thunks/userThunks';


const usersAdapter = createEntityAdapter({
  selectId: (user) => user._id,
});

const initialState = usersAdapter.getInitialState({
  selectedUser: null,
  isLoading: false,
  error: null,
});

const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    clearSelectedUser: (state) => {
      state.selectedUser = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Получение пользователя по ID
      .addCase(fetchUserById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchUserById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectedUser = action.payload;
        usersAdapter.upsertOne(state, action.payload);
      })
      .addCase(fetchUserById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      // Получение всех пользователей
      .addCase(fetchUsers.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.isLoading = false;
        usersAdapter.setAll(state, action.payload);
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      // Обновление пользователя
      .addCase(fetchUpdateUser.fulfilled, (state, action) => {
        const updatedUser = action.payload;

        usersAdapter.upsertOne(state, updatedUser);

        if (state.selectedUser?._id === updatedUser._id) {
          state.selectedUser = updatedUser;
        }
      });
  },
});

export const { clearSelectedUser } = userSlice.actions;

export const {
  selectAll: selectAllUsers,
  selectById: selectUserById,
  selectIds: selectUserIds,
} = usersAdapter.getSelectors((state) => state.users);

export default userSlice.reducer;