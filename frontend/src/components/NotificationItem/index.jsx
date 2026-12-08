import { useDispatch } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';

import styles from './NotificationItem.module.css';

// import { postsSelectors } from '../../redux/slices/postSlice.js';
import { markNotificationAsRead } from '../../redux/thunks/notificationThunks.js';

import defaultAvatar from '../../assets/icons/default-icon.svg';

function NotificationItem({ notification, onClose }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  // Автор уведомления приходит с backend
  const sender = notification.senderId;

  // Получаем публикацию из Redux
  // const post = useSelector((state) =>
  //   postsSelectors.selectById(state, notification.postId),
  // );
  // Публикация приходит с backend через populate
  const post = notification.postId;

  // Помечаем уведомление как прочитанное
  const handleClick = () => {
    if (!notification.isRead) {
      dispatch(markNotificationAsRead(notification._id));
    }
  };

  // Переход в профиль автора
  const handleProfileClick = () => {
    handleClick();
    navigate(`/profile/${sender._id}`);
    onClose();
  };

  // Переход к публикации
  const handlePostClick = () => {
    if (!post) return;

    handleClick();

    navigate(`/post/${post._id}`, {
      state: { backgroundLocation: location },
    });

    onClose();
  };

  const messages = {
    like: 'liked your post',
    comment: 'commented on your post',
    follow: 'started following you',
  };

  const date = new Date(notification.createdAt).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
  });

  if (!sender || typeof sender === 'string') return null;

  return (
    <div
      className={`${styles.notificationItem} ${
        !notification.isRead ? styles.unread : ''
      }`}
    >
      <button
        type="button"
        className={styles.profileButton}
        onClick={handleProfileClick}
        aria-label={`Open ${sender.username}'s profile`}
      >
        <img
          src={sender.avatar || defaultAvatar}
          alt={sender.username}
          className={styles.avatar}
        />
      </button>

      <div className={styles.content}>
        <p className={styles.message}>
          <button
            type="button"
            className={styles.username}
            onClick={handleProfileClick}
          >
            {sender.username}
          </button>{' '}
          {messages[notification.type]}
        </p>

        <span className={styles.date}>{date}</span>
      </div>

      {post && (
        <button
          type="button"
          className={styles.postButton}
          onClick={handlePostClick}
          aria-label="Open post"
        >
          <img src={post.image} alt="Post" className={styles.postImage} />
        </button>
      )}
    </div>
  );
}

export default NotificationItem;
