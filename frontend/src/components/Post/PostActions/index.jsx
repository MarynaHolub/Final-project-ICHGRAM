
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import {
  fetchLikesByPostId,
  likePost,
  unlikePost,
} from '../../../redux/thunks/likeThunks.js';

import { likesSelectors } from '../../../redux/slices/likeSlice.js';

import LikeIcon from '../../../assets/icons/like.svg?react';
import LikeFilledIcon from '../../../assets/icons/like-filled.svg?react';
import CommentIcon from '../../../assets/icons/comment.svg?react';

import styles from './PostActions.module.css';

function PostActions({ postId, onCommentClick, variant = 'modal' }) {
  const dispatch = useDispatch();

  // Текущий пользователь
  const currentUserId = useSelector(
    (state) => state.auth.user?._id,
  );

  // Все лайки из Redux
  const allLikes = useSelector(likesSelectors.selectAll);

  // Лайки конкретного поста
  const likes = allLikes.filter((like) => like.postId === postId);

  // Проверяем, поставил ли текущий пользователь лайк
  const isLiked = likes.some(
    (like) => like.userId === currentUserId,
  );

  // Количество лайков
  const likesCount = likes.length;

  // Состояние загрузки
  const isLoading = useSelector(
    (state) => state.likes.loadingByPostId[postId],
  );

  const isLoaded = useSelector(
    (state) => state.likes.loadedByPostId[postId],
  );

  const error = useSelector(
    (state) => state.likes.errorByPostId[postId],
  );

  // Состояние добавления или удаления лайка
  const actionLoading = useSelector(
    (state) => state.likes.actionLoadingByPostId[postId],
  );

  // Загружаем лайки публикации
  useEffect(() => {
    if (postId && !isLoaded && !isLoading) {
      dispatch(fetchLikesByPostId(postId));
    }
  }, [dispatch, postId, isLoaded, isLoading]);

  // Добавить или удалить лайк
  const handleLike = () => {
    if (!currentUserId || !isLoaded || actionLoading) return;

    if (isLiked) {
      dispatch(unlikePost(postId));
    } else {
      dispatch(likePost(postId));
    }
  };

  return (
    <div
      className={`${styles.postActions} ${
        variant === 'modal' ? styles.postFeedActions : ''
      }`}
    >
      <div className={styles.postIcons}>
        <button
          type="button"
          className={styles.likeButton}
          onClick={handleLike}
          disabled={!isLoaded || isLoading || actionLoading || !currentUserId}
          aria-label={isLiked ? 'Unlike post' : 'Like post'}
        >
          {isLiked ? <LikeFilledIcon /> : <LikeIcon />}
        </button>

        <button
          type="button"
          className={styles.commentButton}
          onClick={onCommentClick}
          aria-label="Write a comment"
        >
          <CommentIcon />
        </button>
      </div>

      <span className={styles.likesCount}>
        {likesCount} {likesCount === 1 ? 'like' : 'likes'}
      </span>

      {error && (
        <button
          type="button"
          onClick={() => dispatch(fetchLikesByPostId(postId))}
        >
          Retry loading likes
        </button>
      )}
    </div>
  );
}

export default PostActions;
