import { useSelector } from 'react-redux';
import { selectUserNotifications } from '../../../redux/selectors/selectorsNotification';
import styles from './NotificationsPanel.module.css';
import panelStyles from '../Panel.module.css';
import NotificationItem from '../../NotificationItem';

function NotificationsPanel({ isOpen, onClose }) {
  // Получаем уведомления текущего пользователя из Redux
  const notifications = useSelector(selectUserNotifications);

  // Разделяем уведомления на новые и прочитанные
  const newNotifications = notifications.filter(
    (notification) => !notification.isRead,
  );

  const oldNotifications = notifications.filter(
    (notification) => notification.isRead,
  );

  if (!isOpen) return null;

  return (
    <div>
      <div className={panelStyles.overlay} onClick={onClose} />

      <div className={`${panelStyles.panel} ${panelStyles.open}`}>
        <p className={styles.title}>Notifications</p>

        <p className={styles.sectionTitle}>New</p>

        <div className={styles.list}>
          {newNotifications.length > 0 ? (
            newNotifications.map((notification) => (
              <NotificationItem
                key={notification._id}
                notification={notification}
                onClose={onClose}
              />
            ))
          ) : (
            <p className={styles.empty}>No new notifications</p>
          )}
        </div>

        {oldNotifications.length > 0 && (
          <div className={styles.list}>
            <p className={styles.sectionTitle}>Read</p>

            {oldNotifications.map((notification) => (
              <NotificationItem
                key={notification._id}
                notification={notification}
                onClose={onClose}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default NotificationsPanel;
