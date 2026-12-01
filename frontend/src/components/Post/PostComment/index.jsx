import { useDispatch, useSelector } from 'react-redux';
import {
  users as mockUsers,
  commentLikes as mockCommentLikes,
} from '../../../mock.js';
import {
  likeComment,
  unlikeComment,
} from '../../../redux/thunks/commentLikeThunks.js';
import { commentLikesSelectors } from '../../../redux/slices/commentLikeSlice.js';
import styles from './PostComment.module.css';
import HeartIcon from '../../../assets/icons/like-small.svg?react';
import HeartFilledIcon from '../../../assets/icons/like-small-full.svg?react';
import { getTimeAgo } from '../../../utils/getTimeAgo.js';

function PostComment({ comment, variant = 'modal' }) {
  const dispatch = useDispatch();

  // Пока текущий пользователь — user1 из mock
  const currentUserId = 'user1';

  // Получаем пользователей из Redux
  const usersFromRedux = useSelector((state) => state.users.users);

  // Если Redux пустой, используем mock
  const users = usersFromRedux.length ? usersFromRedux : mockUsers;

  // Находим автора комментария
  const user = users.find((user) => user._id === comment.userId);

  // Получаем лайки комментариев из Redux
  const likesFromRedux = useSelector(commentLikesSelectors.selectAll);

  // Если Redux пустой, используем mock
  const likes = likesFromRedux.length ? likesFromRedux : mockCommentLikes;

  // Проверяем, поставил ли текущий пользователь лайк
  const isLiked = likes.some(
    (like) => like.commentId === comment._id && like.userId === currentUserId,
  );

  // Считаем количество лайков
  const likesCount = likes.filter(
    (like) => like.commentId === comment._id,
  ).length;

  // Состояние выполнения действия
  const actionLoading = useSelector(
    (state) => state.commentLikes.actionLoading,
  );

  // Добавляем или убираем лайк
  const handleLike = () => {
    if (isLiked) {
      dispatch(unlikeComment(comment._id));
    } else {
      dispatch(likeComment(comment._id));
    }
  };

  // Форматируем дату
  const date = getTimeAgo(comment.createdAt);

  if (!user) return null;

  return (
    // <div className={styles.postComment}>
    <div
      className={`${styles.postComment} ${
        variant === 'feed' ? styles.feedComment : ''
      }`}
    >
      {/* Аватар комментария */}
      <div className={styles.commentAuthor}>
        <img
          src={user.avatar}
          alt={`${user.username}'s avatar`}
          className={styles.avatar}
        />
      </div>

      <div className={styles.commentContent}>
        {/* Текст комментария */}
        <div>
          <p className={styles.commentText}>
            <span className={styles.username}>{user.username}</span>
            {comment.text}
          </p>
        </div>

        <div className={styles.commentDateCount}>
          {/* Дата комментария */}
          <span className={styles.commentDate}>{date}</span>

          {likesCount > 0 && (
            <span className={styles.likeCount}>Likes: {likesCount}</span>
          )}
        </div>
      </div>

      {/* Лайк комментария */}
      <button
        type="button"
        className={`${styles.likeButton} ${isLiked ? styles.liked : ''}`}
        onClick={handleLike}
        disabled={actionLoading}
        aria-label={isLiked ? 'Unlike comment' : 'Like comment'}
      >
        {/* <span>{isLiked ? '♥' : '♡'}</span> */}
        <span>{isLiked ? <HeartFilledIcon /> : <HeartIcon />}</span>
      </button>
    </div>
  );
}

export default PostComment;
