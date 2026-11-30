import { useDispatch, useSelector } from 'react-redux';

import { likes as mockLikes } from '../../../mock.js';
import { likePost, unlikePost } from '../../../redux/thunks/likeThunks.js';
import { likesSelectors } from '../../../redux/slices/likeSlice.js';

import LikeIcon from '../../../assets/icons/like.svg?react';
import LikeFilledIcon from '../../../assets/icons/like-filled.svg?react';
import CommentIcon from '../../../assets/icons/comment.svg?react';

import styles from './PostActions.module.css';

function PostActions({ postId, onCommentClick, variant = 'modal' }) {
  const dispatch = useDispatch();

  // Пока текущий пользователь — user1 из mock
  const currentUserId = 'user1';

  // Получаем лайки из Redux
  const likesFromRedux = useSelector(likesSelectors.selectAll);

  // Если Redux пустой, используем mock
  const likes = likesFromRedux.length ? likesFromRedux : mockLikes;

  // Проверяем, поставил ли текущий пользователь лайк
  const isLiked = likes.some(
    (like) => like.postId === postId && like.userId === currentUserId,
  );

  // Считаем количество лайков публикации
  const likesCount = likes.filter((like) => like.postId === postId).length;

  // Состояние выполнения действия
  const actionLoading = useSelector((state) => state.likes.actionLoading);

  // Добавляем или убираем лайк
  const handleLike = () => {
    if (isLiked) {
      dispatch(unlikePost(postId));
    } else {
      dispatch(likePost(postId));
    }
  };

  return (
    // <div className={styles.postActions}>
    // <div className={variant === 'feed' ? styles.postFeedActions : styles.postActions}>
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
          disabled={actionLoading}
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
    </div>
  );
}

export default PostActions;
