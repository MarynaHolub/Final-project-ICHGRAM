
import styles from './PostComment.module.css';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchCommentLikes,
  likeComment,
  unlikeComment,
} from '../../../redux/thunks/commentLikeThunks.js';
import { commentLikesSelectors } from '../../../redux/slices/commentLikeSlice.js';
import HeartIcon from '../../../assets/icons/like-small.svg?react';
import HeartFilledIcon from '../../../assets/icons/like-small-full.svg?react';
import { getTimeAgo } from '../../../utils/getTimeAgo.js';
import defaultAvatar from '../../../assets/icons/default-icon.svg';

function PostComment({ comment, variant = 'modal' }) {
  const dispatch = useDispatch();

  // Автор комментария приходит с backend
  const author = comment.author;

  // ID текущего пользователя
  const currentUserId = useSelector(
    (state) => state.auth.user?._id,
  );

  // Все лайки из Redux
  const allLikes = useSelector(commentLikesSelectors.selectAll);

  // Лайки конкретного комментария
  const likes = allLikes.filter(
    (like) => like.commentId === comment._id,
  );

  // Проверяем, поставил ли текущий пользователь лайк
  const isLiked = likes.some(
    (like) => like.userId === currentUserId,
  );

  // Количество лайков
  const likesCount = likes.length;

  // Состояние загрузки лайков
  const isLoading = useSelector(
    (state) => state.commentLikes.loadingByCommentId[comment._id],
  );

  const isLoaded = useSelector(
    (state) => state.commentLikes.loadedByCommentId[comment._id],
  );

  const error = useSelector(
    (state) => state.commentLikes.errorByCommentId[comment._id],
  );

  // Состояние добавления или удаления лайка
  const actionLoading = useSelector(
    (state) =>
      state.commentLikes.actionLoadingByCommentId[comment._id],
  );

  // Загружаем лайки при появлении комментария
  useEffect(() => {
    if (!isLoaded && !isLoading && !error) {
      dispatch(fetchCommentLikes(comment._id));
    }
  }, [dispatch, comment._id, isLoaded, isLoading, error]);

  // Добавить или удалить лайк
  const handleLike = () => {
    if (actionLoading || !currentUserId) return;

    if (isLiked) {
      dispatch(unlikeComment(comment._id));
    } else {
      dispatch(likeComment(comment._id));
    }
  };

  // Форматируем дату
  const date = getTimeAgo(comment.createdAt);

  if (!author) return null;

  return (
    <div
      className={`${styles.postComment} ${
        variant === 'feed' ? styles.feedComment : ''
      }`}
    >
      {/* Автор комментария */}
      <div className={styles.commentAuthor}>
        <img
          src={author.avatar || defaultAvatar}
          alt={`${author.username}'s avatar`}
          className={styles.avatar}
        />
      </div>

      <div className={styles.commentContent}>
        {/* Текст комментария */}
        <div>
          <p className={styles.commentText}>
            <span className={styles.username}>
              {author.username}
            </span>
            {comment.text}
          </p>
        </div>

        <div className={styles.commentDateCount}>
          {/* Дата комментария */}
          <span className={styles.commentDate}>{date}</span>

          {/* Количество лайков */}
          {likesCount > 0 && (
            <span className={styles.likeCount}>
              Likes: {likesCount}
            </span>
          )}
        </div>
      </div>

      {/* Лайк комментария */}
      <button
        type="button"
        className={`${styles.likeButton} ${
          isLiked ? styles.liked : ''
        }`}
        onClick={handleLike}
        disabled={isLoading || actionLoading || !currentUserId}
        aria-label={isLiked ? 'Unlike comment' : 'Like comment'}
      >
        <span>
          {isLiked ? <HeartFilledIcon /> : <HeartIcon />}
        </span>
      </button>

      {/* Ошибка загрузки лайков */}
      {error && (
        <button
          type="button"
          onClick={() => dispatch(fetchCommentLikes(comment._id))}
        >
          Retry loading likes
        </button>
      )}
    </div>
  );
}

export default PostComment;
