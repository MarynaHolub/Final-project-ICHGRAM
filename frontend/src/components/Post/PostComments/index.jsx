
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
    if (postId && !isLoaded && !isLoading && !error) {
      dispatch(fetchCommentsByPostId(postId));
    }
  }, [dispatch, postId, isLoaded, isLoading, error]);

  return (
    <div className={styles.postComments}>
      {isLoading ? (
        <p>Loading comments...</p>
      ) : error ? (
        <p>Failed to load comments. Please refresh the page.</p>
      ) : comments.length === 0 ? (
        <div className={styles.emptyComments}>No comments yet</div>
      ) : (
        comments.map((comment) => (
          <PostComment key={comment._id} comment={comment} />
        ))
      )}
    </div>
  );
}

export default PostComments;
