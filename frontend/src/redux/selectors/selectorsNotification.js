
import { createSelector } from '@reduxjs/toolkit';

// Получаем все уведомления
const selectAllNotifications = (state) =>
  state.notifications.notifications;

// ID текущего пользователя (пока mock)
const selectCurrentUserId = (state) =>
  state.auth.user?._id || 'user1';

// Уведомления текущего пользователя
export const selectUserNotifications = createSelector(
  [selectAllNotifications, selectCurrentUserId],
  (notifications, userId) =>
    notifications
      .filter((notification) => notification.recipientId === userId)
      .sort(
        (a, b) =>
          new Date(b.createdAt) - new Date(a.createdAt),
      ),
);

// Только непрочитанные уведомления
export const selectUnreadNotifications = createSelector(
  [selectUserNotifications],
  (notifications) =>
    notifications.filter((notification) => !notification.isRead),
);

// Количество непрочитанных уведомлений
export const selectUnreadNotificationsCount = createSelector(
  [selectUnreadNotifications],
  (notifications) => notifications.length,
);


// selectUserNotifications — отбирает уведомления, адресованные текущему пользователю, и сортирует их от новых к старым.
// selectUnreadNotifications — оставляет только непрочитанные.
// selectUnreadNotificationsCount — возвращает число непрочитанных. Именно его будем использовать для счётчика в Sidebar.