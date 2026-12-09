import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

// import { selectUserById } from '../../../redux/slices/userSlice.js';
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
import { useNavigate } from 'react-router-dom';

function PostHeader({
  userId,
  author,
  description,
  createdAt,
  variant = 'modal',
}) {
  const [showActions, setShowActions] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const currentUserId = useSelector((state) => state.auth.user?._id);

  const user = author;
  const authorId = author?._id || userId;

  const handleProfileClick = () => {
    if (!authorId) return;

    navigate(`/profile/${authorId}`);
  };

  const isFollowing = useSelector((state) =>
    selectFollowStatus(state, authorId),
  );

  const statusLoaded = useSelector((state) =>
    selectFollowStatusLoaded(state, authorId),
  );

  const statusLoading = useSelector((state) =>
    selectFollowStatusLoading(state, authorId),
  );

  const actionLoading = useSelector((state) =>
    selectFollowActionLoading(state, authorId),
  );

  const statusError = useSelector(
    (state) => state.follows.statusErrorByUser[authorId],
  );

  const isOwner = currentUserId === authorId;

  // Загружаем статус только один раз для каждого пользователя
  useEffect(() => {
    if (currentUserId && authorId && !isOwner && !statusLoaded) {
      dispatch(fetchFollowStatus(authorId));
    }
  }, [dispatch, currentUserId, authorId, isOwner, statusLoaded]);

  // Подписаться или отписаться
  const handleFollowToggle = () => {
    if (!statusLoaded || actionLoading) return;

    if (isFollowing) {
      dispatch(unfollowUser(authorId));
    } else {
      dispatch(followUser(authorId));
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
        <button
          type="button"
          className={styles.profileLink}
          onClick={handleProfileClick}
        >
          <img
            src={user.avatar || defaultAvatar}
            alt={`${user.username}'s avatar`}
            className={styles.avatar}
          />
        </button>

        <button
          type="button"
          className={styles.profileLink}
          onClick={handleProfileClick}
        >
          <span className={styles.username}>{user.username}</span>
        </button>

        {variant === 'feed' && <PunctIcon className={styles.punctIcon} />}

        {variant === 'feed' && createdAt && <PostDate createdAt={createdAt} />}

        <PunctIcon className={styles.punctIcon} />

        {!isOwner && (
          <button
            type="button"
            className={styles.followBtn}
            onClick={
              statusError
                ? () => dispatch(fetchFollowStatus(authorId))
                : handleFollowToggle
            }
            disabled={
              statusLoading || actionLoading || (!statusLoaded && !statusError)
            }
          >
            {statusError ? 'Retry' : isFollowing ? 'Unfollow' : 'Follow'}
          </button>
        )}

        <button
          type="button"
          className={styles.actionsButton}
          onClick={() => setShowActions(true)}
        >
          <img src={actions} alt="actions" className={styles.actions} />
        </button>
      </div>

      {variant === 'modal' && (
        <div className={styles.userInfo}>
          <button
            type="button"
            className={styles.profileLink}
            onClick={handleProfileClick}
          >
            <img
              src={user.avatar || defaultAvatar}
              alt={`${user.username}'s avatar`}
              className={styles.avatar}
            />
          </button>

          <div className={styles.userDescDate}>
            {description && (
              <p className={styles.postDescription}>
                {/* <span className={styles.username}>{user.username}</span> */}
                <button
                  type="button"
                  className={styles.profileLink}
                  onClick={handleProfileClick}
                >
                  <span className={styles.username}>{user.username}</span>
                </button>
                {description}
              </p>
            )}

            {createdAt && <PostDate createdAt={createdAt} />}
          </div>
        </div>
      )}

      {showActions && (
        <PostActionsModal
          userId={authorId}
          isOwner={isOwner}
          onClose={() => setShowActions(false)}
        />
      )}
    </div>
  );
}

export default PostHeader;
