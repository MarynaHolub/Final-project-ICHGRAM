import { createSlice } from '@reduxjs/toolkit';
import {
  fetchForgotPassword,
  fetchLoginUser,
  fetchRegisterUser,
  fetchResetPassword,
  fetchCurrentUser,
} from '../thunks/authThunks';
import { fetchUpdateUser } from '../thunks/userThunks';

const initialState = {
  user: null,
  // token: null,
  isAuthenticated: false,
  isLoading: false,
  authChecked: false,
  error: null,
  successMessage: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    updateUser: (state, action) => {
      state.user = {
        ...state.user,
        ...action.payload,
      };
    },
    logout: () => ({
      ...initialState,
      authChecked: true,
    }),
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchLoginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchLoginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        // state.token = action.payload.token;
        state.isAuthenticated = true;
      })
      .addCase(fetchLoginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.user = null;
        state.isAuthenticated = false;
        state.error = action.payload || action.error.message;
      })

      .addCase(fetchRegisterUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchRegisterUser.fulfilled, (state) => {
        state.isLoading = false;
        // state.user = action.payload.user;
        state.user = null;
        // state.token = action.payload.token;
        state.isAuthenticated = false;
      })
      .addCase(fetchRegisterUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      })
      .addCase(fetchForgotPassword.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(fetchForgotPassword.fulfilled, (state, action) => {
        state.isLoading = false;
        state.successMessage = action.payload.message;
      })
      .addCase(fetchForgotPassword.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      })
      .addCase(fetchResetPassword.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(fetchResetPassword.fulfilled, (state, action) => {
        state.isLoading = false;
        state.successMessage = action.payload.message;
      })
      .addCase(fetchResetPassword.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      })
      .addCase(fetchCurrentUser.pending, (state) => {
        state.isLoading = true;
        state.authChecked = false;
        state.error = null;
      })
      .addCase(fetchCurrentUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.authChecked = true;
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(fetchCurrentUser.rejected, (state) => {
        state.isLoading = false;
        state.authChecked = true;
        state.user = null;
        state.isAuthenticated = false;
      })
      .addCase(fetchUpdateUser.fulfilled, (state, action) => {
        state.user = action.payload;
      });
  },
});

export const { updateUser, logout } = authSlice.actions; // updateUser — синхронный reducer

export default authSlice.reducer;


// - isAuthenticated — определяет, авторизован ли пользователь.
// - fetchCurrentUser — восстанавливает авторизацию после перезагрузки страницы.
// - logout — сбрасывает авторизацию при выходе.

// action.payload	Значение, переданное через rejectWithValue
// action.error.message	Стандартное сообщение об ошибке Redux Toolkit

// Как теперь работает обновление
// 1. EditProfile отправляет fetchUpdateUser.
// 2. userThunks.js делает PATCH-запрос к серверу.
// 3. userSlice обновляет пользователя в Entity Adapter.
// 4. authSlice обновляет state.auth.user.
// 5. Компоненты получают новые данные из Redux.
// Важно: это один thunk и один запрос к серверу. Оба slice просто обрабатывают результат одного и того же action.
