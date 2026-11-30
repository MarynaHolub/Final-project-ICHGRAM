import { useDispatch, useSelector } from 'react-redux';
import { likes as mockLikes } from '../../../mock.js';
import { likePost, unlikePost } from '../../../redux/thunks/likeThunks.js';
import { likesSelectors } from '../../../redux/slices/likeSlice.js';
import styles from './PostActions.module.css';
import LikeIcon from '../../../assets/icons/like.svg?react';
import LikeFilledIcon from '../../../assets/icons/like-filled.svg?react';
import CommentIcon from '../../../assets/icons/comment.svg?react';

function PostActions({ postId, createdAt, onCommentClick }) {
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

  // Форматируем дату
  const date = new Date(createdAt).toLocaleDateString('de-DE');

  return (
    <div className={styles.postActions}>
      <div className={styles.postIcons}>
        <button
          type="button"
          // className={`${styles.likeButton} ${isLiked ? styles.liked : ''}`}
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

      {/* Дата публикации */}
      {date && <span className={styles.postDate}>{date}</span>}
    </div>
  );
}

export default PostActions;

// Важно: мы используем likesSelectors.selectAll, а не создаём массив вручную через map. Это помогает избежать предупреждений React-Redux о нестабильном результате useSelector
