import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { selectUserById } from '../../../redux/slices/userSlice.js';
import {
  selectFollowStatus,
  selectFollowStatusLoaded,
  selectFollowStatusLoading,
  selectFollowActionLoading,
} from '../../../redux/selectors/selectorsFollow.js';

import {
  fetchFollowStatus,
  followUser,
  unfollowUser,
} from '../../../redux/thunks/followThunks';

import PunctIcon from '../../../assets/icons/punct.svg?react';
import actions from '../../../assets/icons/actions.svg';
import defaultAvatar from '../../../assets/icons/default-icon.svg';

import styles from './PostHeader.module.css';
import PostDate from '../PostDate/index.jsx';
import PostActionsModal from '../PostActionsModal/index.jsx';

function PostHeader({
  userId,
  author,
  description,
  createdAt,
  variant = 'modal',
}) {
  const [showActions, setShowActions] = useState(false);

  const dispatch = useDispatch();

  const currentUserId = useSelector((state) => state.auth.user?._id);

  const userFromRedux = useSelector((state) =>
    selectUserById(state, userId),
  );

  const user = author || userFromRedux;

  const isFollowing = useSelector((state) =>
    selectFollowStatus(state, userId),
  );

  const statusLoaded = useSelector((state) =>
    selectFollowStatusLoaded(state, userId),
  );

  const statusLoading = useSelector((state) =>
    selectFollowStatusLoading(state, userId),
  );

  const statusError = useSelector(
    (state) => state.follows.statusErrorByUser[userId],
  );

  const actionLoading = useSelector((state) =>
    selectFollowActionLoading(state, userId),
  );

  const isOwner = currentUserId === userId;

  // Загружаем статус только один раз для каждого пользователя
  useEffect(() => {
    if (currentUserId && userId && !isOwner && !statusLoaded) {
      dispatch(fetchFollowStatus(userId));
    }
  }, [dispatch, currentUserId, userId, isOwner, statusLoaded]);

  // Подписаться или отписаться
  const handleFollowToggle = () => {
    if (!statusLoaded || actionLoading) return;

    if (isFollowing) {
      dispatch(unfollowUser(userId));
    } else {
      dispatch(followUser(userId));
    }
  };

  if (!user) return null;

  return (
    <div className={styles.postHeader}>
      <div
        className={`${styles.userHeader} ${
          variant === 'feed' ? styles.feedHeader : ''
        }`}
      >
        <img
          src={user.avatar || defaultAvatar}
          alt={`${user.username}'s avatar`}
          className={styles.avatar}
        />

        <p className={styles.username}>{user.username}</p>

        {variant === 'feed' && (
          <PunctIcon className={styles.punctIcon} />
        )}

        {variant === 'feed' && createdAt && (
          <PostDate createdAt={createdAt} />
        )}

        <PunctIcon className={styles.punctIcon} />

        {!isOwner && (
          <button
            type="button"
            className={styles.followBtn}
            onClick={
              statusError
                ? () => dispatch(fetchFollowStatus(userId))
                : handleFollowToggle
            }
            disabled={
              statusLoading ||
              actionLoading ||
              (!statusLoaded && !statusError)
            }
          >
            {statusError
              ? 'Retry'
              : isFollowing
                ? 'Unfollow'
                : 'Follow'}
          </button>
        )}

        <button
          type="button"
          className={styles.actionsButton}
          onClick={() => setShowActions(true)}
        >
          <img
            src={actions}
            alt="actions"
            className={styles.actions}
          />
        </button>
      </div>

      {variant === 'modal' && (
        <div className={styles.userInfo}>
          <img
            src={user.avatar || defaultAvatar}
            alt={`${user.username}'s avatar`}
            className={styles.avatar}
          />

          <div className={styles.userDescDate}>
            {description && (
              <p className={styles.postDescription}>
                <span className={styles.username}>
                  {user.username}
                </span>
                {description}
              </p>
            )}

            {createdAt && <PostDate createdAt={createdAt} />}
          </div>
        </div>
      )}

      {showActions && (
        <PostActionsModal
          userId={userId}
          isOwner={isOwner}
          onClose={() => setShowActions(false)}
        />
      )}
    </div>
  );
}

export default PostHeader;