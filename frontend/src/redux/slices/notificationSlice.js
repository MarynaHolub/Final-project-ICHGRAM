import { createSlice } from '@reduxjs/toolkit';

import {
  fetchNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
} from '../thunks/notificationThunks.js';

const initialState = {
  notifications: [],
  loading: false,
  loaded: false,
  error: null,
  markAllLoading: false,
};

const notificationSlice = createSlice({
  name: 'notifications',
  initialState,

  reducers: {
    addNotification: (state, action) => {
      state.notifications.unshift(action.payload);
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchNotifications.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.loading = false;
        state.loaded = true;
        state.notifications = action.payload;
      })
      .addCase(fetchNotifications.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(markNotificationAsRead.fulfilled, (state, action) => {
        const notification = state.notifications.find(
          (item) => item._id === action.meta.arg,
        );

        if (notification) {
          notification.isRead = true;
        }
      })

      .addCase(markAllNotificationsAsRead.pending, (state) => {
        state.markAllLoading = true;
      })
      .addCase(markAllNotificationsAsRead.fulfilled, (state) => {
        state.markAllLoading = false;

        state.notifications.forEach((notification) => {
          notification.isRead = true;
        });
      })
      .addCase(markAllNotificationsAsRead.rejected, (state) => {
        state.markAllLoading = false;
      });
  },
});

export const { addNotification } = notificationSlice.actions;

export default notificationSlice.reducer;
