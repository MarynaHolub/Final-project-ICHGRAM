import { useSelector, useDispatch } from 'react-redux';
import { users as mockUsers, posts as mockPosts } from '../../mock.js';
import styles from './NotificationItem.module.css';

import { markAsRead } from '../../redux/slices/notificationSlice.js';

function NotificationItem({ notification }) {
  const dispatch = useDispatch();

  // При клике помечаем уведомление как прочитанное
  const handleClick = () => {
    if (!notification.isRead) {
      dispatch(markAsRead(notification._id));
    }
  };

  // Получаем пользователей из Redux или mock
  const usersFromRedux = useSelector((state) => state.users.users);

  // Получаем публикации из Redux или mock
  const postsFromRedux = useSelector((state) => state.posts);

  // Ищем публикацию сначала в Redux, затем в mock
  const post =
    postsFromRedux.entities?.[notification.postId] ||
    mockPosts.find((item) => item._id === notification.postId);

  // Сначала ищем пользователя в Redux, затем в mock
  const sender =
    usersFromRedux.find((user) => user._id === notification.senderId) ||
    mockUsers.find((user) => user._id === notification.senderId);

  if (!sender) return null;

  // Формируем текст в зависимости от типа уведомления
  const messages = {
    like: 'liked your post',
    comment: 'commented on your post',
    follow: 'started following you',
  };

  const date = new Date(notification.createdAt).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
  });

  return (
    <div
      className={`${styles.notificationItem} ${
        !notification.isRead ? styles.unread : ''
      }`}
      onClick={handleClick}
    >
      <img
        src={sender.avatar}
        alt={sender.username}
        className={styles.avatar}
      />

      <div className={styles.content}>
        <p className={styles.message}>
          <strong>{sender.username}</strong> {messages[notification.type]}
        </p>

        <span className={styles.date}>{date}</span>
      </div>

      {post && <img src={post.image} alt="Post" className={styles.postImage} />}
    </div>
  );
}

export default NotificationItem;

// Пользователь открывает Notifications — уведомления остаются в своих разделах.
// Кликает на непрочитанное уведомление.
// Вызывается dispatch(markAsRead(notification._id)).
// В Redux свойство isRead меняется на true.
// Компонент автоматически перерисовывается, и уведомление перемещается из New в Earlier.
