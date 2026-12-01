
import { createSlice } from '@reduxjs/toolkit';

import { notifications as mockNotifications } from '../../mock.js';

const notificationSlice = createSlice({
  name: 'notifications',

  initialState: {
    notifications: mockNotifications,
    loading: false,
    error: null,
  },

  reducers: {
    // Добавляем новое уведомление
    addNotification: (state, action) => {
      state.notifications.unshift(action.payload);
    },

    // Помечаем уведомление как прочитанное
    markAsRead: (state, action) => {
      const notification = state.notifications.find(
        (item) => item._id === action.payload,
      );

      if (notification) {
        notification.isRead = true;
      }
    },

    // Помечаем все уведомления как прочитанные
    markAllAsRead: (state) => {
      state.notifications.forEach((notification) => {
        notification.isRead = true;
      });
    },
  },
});

export const {
  addNotification,
  markAsRead,
  markAllAsRead,
} = notificationSlice.actions;

export default notificationSlice.reducer;
