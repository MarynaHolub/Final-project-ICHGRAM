import { useDispatch, useSelector } from 'react-redux';

import { likes as mockLikes } from '../../../mock.js';

import {
  likePost,
  unlikePost,
} from '../../../redux/thunks/likeThunks.js';

import { likesSelectors } from '../../../redux/slices/likeSlice.js';

import styles from './PostActions.module.css';

function PostActions({ postId }) {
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
    <div className={styles.postActions}>
      <button
        type="button"
        className={`${styles.likeButton} ${isLiked ? styles.liked : ''}`}
        onClick={handleLike}
        disabled={actionLoading}
        aria-label={isLiked ? 'Unlike post' : 'Like post'}
      >
        {isLiked ? '♥' : '♡'}
      </button>

      <span className={styles.likesCount}>
        {likesCount} {likesCount === 1 ? 'like' : 'likes'}
      </span>
    </div>
  );
}

export default PostActions;


// Важно: мы используем likesSelectors.selectAll, а не создаём массив вручную через map. Это помогает избежать предупреждений React-Redux о нестабильном результате useSelector