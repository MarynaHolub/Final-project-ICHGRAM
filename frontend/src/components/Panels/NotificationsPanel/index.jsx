import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { fetchNotifications } from '../../../redux/thunks/notificationThunks.js';
import { selectUserNotifications } from '../../../redux/selectors/selectorsNotification.js';

import styles from './NotificationsPanel.module.css';
import panelStyles from '../Panel.module.css';
import NotificationItem from '../../NotificationItem';

function NotificationsPanel({ isOpen, onClose }) {
  const dispatch = useDispatch();

  const notifications = useSelector(selectUserNotifications);

  const isLoading = useSelector((state) => state.notifications.loading);

  const isLoaded = useSelector((state) => state.notifications.loaded);

  const error = useSelector((state) => state.notifications.error);

  const newNotifications = notifications.filter(
    (notification) => !notification.isRead,
  );

  const oldNotifications = notifications.filter(
    (notification) => notification.isRead,
  );

  useEffect(() => {
    if (isOpen && !isLoading && !isLoaded && !error) {
      dispatch(fetchNotifications());
    }
  }, [dispatch, isOpen, isLoading, isLoaded, error]);

  return (
    <>
      {isOpen && (
        <>
          <div className={panelStyles.overlay} onClick={onClose} />

          <div className={`${panelStyles.panel} ${panelStyles.open}`}>
            <p className={styles.title}>Notifications</p>

            {isLoading ? (
              <p>Loading notifications...</p>
            ) : error ? (
              <p>Failed to load notifications. Please refresh the page.</p>
            ) : notifications.length === 0 ? (
              <p className={styles.empty}>No notifications yet</p>
            ) : (
              <>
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
              </>
            )}
          </div>
        </>
      )}
    </>
  );
}

export default NotificationsPanel;
