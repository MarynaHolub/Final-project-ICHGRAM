
// import { useSelector, useDispatch } from 'react-redux';
// import { useNavigate, useLocation } from 'react-router-dom';

// import { users as mockUsers, posts as mockPosts } from '../../mock.js';
// import styles from './NotificationItem.module.css';
// import { selectUserById } from '../../redux/slices/userSlice.js';
// import { markAsRead } from '../../redux/slices/notificationSlice.js';

// function NotificationItem({ notification, onClose }) {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const location = useLocation();

//   const usersFromRedux = useSelector((state) => state.users.users);
//   const postsFromRedux = useSelector((state) => state.posts);

//   // Ищем публикацию в Redux или mock
//   const post =
//     postsFromRedux.entities?.[notification.postId] ||
//     mockPosts.find((item) => item._id === notification.postId);

//   // Ищем автора уведомления
//   const sender =
//     usersFromRedux.find((user) => user._id === notification.senderId) ||
//     mockUsers.find((user) => user._id === notification.senderId);

//   if (!sender) return null;

//   // Помечаем уведомление как прочитанное
//   const handleClick = () => {
//     if (!notification.isRead) {
//       dispatch(markAsRead(notification._id));
//     }
//   };

//   // Переход в профиль автора
//   const handleProfileClick = () => {
//     handleClick();
//     navigate(`/profile/${sender._id}`);
//     onClose();
//   };

//   // Переход к публикации
//   const handlePostClick = () => {
//     if (!post) return;

//     handleClick();

//     navigate(`/post/${post._id}`, {
//       state: { backgroundLocation: location },
//     });

//     onClose();
//   };

//   const messages = {
//     like: 'liked your post',
//     comment: 'commented on your post',
//     follow: 'started following you',
//   };

//   const date = new Date(notification.createdAt).toLocaleDateString('en-US', {
//     day: 'numeric',
//     month: 'short',
//   });

//   return (
//     <div
//       className={`${styles.notificationItem} ${
//         !notification.isRead ? styles.unread : ''
//       }`}
//     >
//       <button
//         type="button"
//         className={styles.profileButton}
//         onClick={handleProfileClick}
//         aria-label={`Open ${sender.username}'s profile`}
//       >
//         <img
//           src={sender.avatar}
//           alt={sender.username}
//           className={styles.avatar}
//         />
//       </button>

//       <div className={styles.content}>
//         <p className={styles.message}>
//           <button
//             type="button"
//             className={styles.username}
//             onClick={handleProfileClick}
//           >
//             {sender.username}
//           </button>{' '}
//           {messages[notification.type]}
//         </p>

//         <span className={styles.date}>{date}</span>
//       </div>

//       {post && (
//         <button
//           type="button"
//           className={styles.postButton}
//           onClick={handlePostClick}
//           aria-label="Open post"
//         >
//           <img src={post.image} alt="Post" className={styles.postImage} />
//         </button>
//       )}
//     </div>
//   );
// }

// export default NotificationItem;


import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';

import styles from './NotificationItem.module.css';

import { selectUserById } from '../../redux/slices/userSlice.js';
import { postsSelectors } from '../../redux/slices/postSlice.js';
import { markAsRead } from '../../redux/slices/notificationSlice.js';

import defaultAvatar from '../../assets/icons/default-icon.svg';

function NotificationItem({ notification, onClose }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  // Получаем автора уведомления из Redux
  const sender = useSelector((state) =>
    selectUserById(state, notification.senderId),
  );

  // Получаем публикацию из Redux
  const post = useSelector((state) =>
    postsSelectors.selectById(state, notification.postId),
  );

  if (!sender) return null;

  // Помечаем уведомление как прочитанное
  const handleClick = () => {
    if (!notification.isRead) {
      dispatch(markAsRead(notification._id));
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
          <img
            src={post.image}
            alt="Post"
            className={styles.postImage}
          />
        </button>
      )}
    </div>
  );
}

export default NotificationItem;

