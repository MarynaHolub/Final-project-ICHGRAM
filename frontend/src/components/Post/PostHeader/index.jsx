import { useDispatch, useSelector } from 'react-redux';

import {
  users as mockUsers,
  follows as mockFollows,
} from '../../../mock.js';

import { followsSelectors } from '../../../redux/slices/followSlice';
import { followUser } from '../../../redux/thunks/followThunks';

import styles from './PostHeader.module.css';

function PostHeader({ userId, description }) {
  const dispatch = useDispatch();

  // Пока текущий пользователь — user1 из mock
  const currentUserId = 'user1';

  // Получаем пользователей из Redux
  const usersFromRedux = useSelector((state) => state.users.users);

  // Если Redux пустой, используем mock
  const users = usersFromRedux.length ? usersFromRedux : mockUsers;

  // Находим автора публикации
  const user = users.find((user) => user._id === userId);

  // Получаем подписки из Redux
  const followsFromRedux = useSelector(followsSelectors.selectAll);

  // Если Redux пустой, используем mock
  const follows = followsFromRedux.length ? followsFromRedux : mockFollows;

  // Проверяем, подписан ли текущий пользователь на автора
  const isFollowing = follows.some(
    (follow) =>
      follow.followerId === currentUserId && follow.followingId === userId,
  );

  // Проверяем, открыли ли мы собственную публикацию
  const isOwner = currentUserId === userId;

  // Состояние выполнения действия
  const actionLoading = useSelector((state) => state.follows.actionLoading);

  // Подписываемся на автора
  const handleFollow = () => {
    dispatch(followUser(userId));
  };

  if (!user) return null;

  if (!description) return null;   // Если у публикации нет описания, компонент ничего не отображает — не будет пустого блока

  return (
    <div className={styles.postHeader}>
      <div>
        <div className={styles.userInfo}>
          <img
            src={user.avatar}
            alt={`${user.username}'s avatar`}
            className={styles.avatar}
          />

          <p className={styles.username}>{user.username}</p>
        </div>

        {!isOwner && !isFollowing && (
          <button
            type="button"
            className={styles.followBtn}
            onClick={handleFollow}
            disabled={actionLoading}
          >
            Follow
          </button>
        )}
      </div>

      <div className={styles.postDescription}>{description}</div>
    </div>
  );
}

export default PostHeader;
