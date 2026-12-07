
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { fetchCommentsByPostId } from '../../../redux/thunks/commentThunks.js';
import { selectCommentsByPostId } from '../../../redux/selectors/selectorsComment.js';

import PostComment from '../PostComment';
import styles from './PostComments.module.css';

function PostComments({ postId }) {
  const dispatch = useDispatch();

  const comments = useSelector((state) =>
    selectCommentsByPostId(state, postId),
  );

  const isLoading = useSelector(
    (state) => state.comments.loadingByPostId[postId],
  );

  const isLoaded = useSelector(
    (state) => state.comments.loadedByPostId[postId],
  );

  const error = useSelector(
    (state) => state.comments.errorByPostId[postId],
  );

  useEffect(() => {
    if (postId && !isLoaded && !isLoading) {
      dispatch(fetchCommentsByPostId(postId));
    }
  }, [dispatch, postId, isLoaded, isLoading]);

  if (isLoading) {
    return <div>Loading comments...</div>;
  }

  if (error) {
    return <div>Error loading comments: {error}</div>;
  }

  if (!comments.length) {
    return <div className={styles.emptyComments}>No comments yet</div>;
  }

  return (
    <div className={styles.postComments}>
      {comments.map((comment) => (
        <PostComment key={comment._id} comment={comment} />
      ))}
    </div>
  );
}

export default PostComments;

// Теперь PostComments:
// - сам загружает комментарии при открытии;
// - не делает повторный запрос после успешной загрузки;
// - показывает ошибку, если сервер не ответил;
// - показывает пустое состояние, если комментариев нет;
// - больше не использует mockComments.