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
import { deletePost } from '../../../redux/thunks/postThunks';

function PostHeader({
  postId,
  userId,
  author,
  createdAt,
  variant = 'modal',
  onEdit,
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

  const handleDelete = async () => {
    if (!postId) return;

    try {
      await dispatch(deletePost(postId)).unwrap();

      setShowActions(false);

      // Если пост открыт в модальном окне — закрываем его
      if (variant === 'modal') {
        navigate(-1);
      }
    } catch (error) {
      console.error('Failed to delete post:', error);
    }
  };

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

        {!isOwner && (
          <>
            <PunctIcon className={styles.punctIcon} />

            <button
              type="button"
              className={styles.followBtn}
              onClick={
                statusError
                  ? () => dispatch(fetchFollowStatus(authorId))
                  : handleFollowToggle
              }
              disabled={
                statusLoading ||
                actionLoading ||
                (!statusLoaded && !statusError)
              }
            >
              {statusError ? 'Retry' : isFollowing ? 'Unfollow' : 'Follow'}
            </button>
          </>
        )}

        {variant === 'modal' && (
          <button
            type="button"
            className={styles.actionsButton}
            onClick={() => setShowActions(true)}
          >
            <img src={actions} alt="actions" className={styles.actions} />
          </button>
        )}
      </div>

      {showActions && (
        <PostActionsModal
          userId={authorId}
          isOwner={isOwner}
          onClose={() => setShowActions(false)}
        
          onDelete={handleDelete}
          onEdit={() => {
            setShowActions(false);
            onEdit?.(); // вызвать функцию, только если она передана.
          }}
        />
      )}
    </div>
  );
}

export default PostHeader;
