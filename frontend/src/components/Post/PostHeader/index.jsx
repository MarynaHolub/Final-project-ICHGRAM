import { useDispatch, useSelector } from 'react-redux';
import { users as mockUsers, follows as mockFollows } from '../../../mock.js';
import { followsSelectors } from '../../../redux/slices/followSlice';
import { followUser } from '../../../redux/thunks/followThunks';
import PunctIcon from '../../../assets/icons/punct.svg?react';
import styles from './PostHeader.module.css';
// import { getTimeAgo } from '../../../utils/getTimeAgo.js';
import PostDate from '../PostDate/index.jsx';

function PostHeader({ userId, description, createdAt, variant = 'modal' }) {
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

  // if (!description) return null; // Если у публикации нет описания, компонент ничего не отображает — не будет пустого блока

  // Форматируем дату
  // const date = getTimeAgo(createdAt);

  return (
    <div className={styles.postHeader}>
      {/* <div className={styles.userHeader}> */}
      <div
        className={`${styles.userHeader} ${
          variant === 'feed' ? styles.feedHeader : ''
        }`}
      >
        <img
          src={user.avatar}
          alt={`${user.username}'s avatar`}
          className={styles.avatar}
        />

        <p className={styles.username}>{user.username}</p>

        {variant === 'feed' && <PunctIcon className={styles.punctIcon} />}

        {/* {variant === 'feed' && date && (
          <span className={styles.postDate}>{date}</span>
        )} */}
        
        {variant === 'feed' && createdAt && <PostDate createdAt={createdAt} />}

        <PunctIcon className={styles.punctIcon} />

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

      {/* <div className={styles.userInfo}>
        <img
          src={user.avatar}
          alt={`${user.username}'s avatar`}
          className={styles.avatar}
        /> */}

      {variant === 'modal' && (
        <div className={styles.userInfo}>
          <img
            src={user.avatar}
            alt={`${user.username}'s avatar`}
            className={styles.avatar}
          />

          <div className={styles.userDescDate}>
            {description && (
              <p className={styles.postDescription}>
                <span className={styles.username}>{user.username}</span>
                {description}
              </p>
            )}

            {/* Дата публикации */}
            {/* {date && <span className={styles.postDate}>{date}</span>} */}

            {createdAt && <PostDate createdAt={createdAt} />}
          </div>
        </div>
      )}
    </div>
  );
}

export default PostHeader;
