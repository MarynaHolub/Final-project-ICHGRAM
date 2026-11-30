import { useSelector } from 'react-redux';

import { comments as mockComments } from '../../../mock.js';
import { selectCommentsByPostId } from '../../../redux/selectors/selectorsComment.js';

import PostComment from '../PostComment';
import styles from './PostComments.module.css';

function PostComments({ postId }) {
  // Получаем комментарии из Redux
  const commentsFromRedux = useSelector((state) =>
    selectCommentsByPostId(state, postId),
  );

  // Если в Redux нет комментариев, используем mock
  const comments = commentsFromRedux.length
    ? commentsFromRedux
    : mockComments.filter((comment) => comment.postId === postId);

  if (!comments.length) {
    return <div className={styles.emptyComments}>No comments yet.</div>;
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