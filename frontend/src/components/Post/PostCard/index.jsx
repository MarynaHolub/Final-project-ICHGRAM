import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';

import { fetchPostById } from '../../../redux/thunks/postThunks';
import { postsSelectors } from '../../../redux/slices/postSlice';

import PostImage from '../PostImage';
import PostInfo from '../PostInfo';

import styles from './PostCard.module.css';
import PostHeader from '../PostHeader';
import PostFeedInfo from '../PostFeedInfo';
// import PostDescription from '../PostDescription';

function PostCard({
  postId,
  initialPost,
  variant = 'modal',
  focusComment = false,
}) {
  const dispatch = useDispatch();

  // Ищем публикацию в Redux по ID
  const postRedux = useSelector((state) =>
    postsSelectors.selectById(state, postId),
  );

  // Если публикации нет в Redux, используем mock
  const post = postRedux || initialPost;

  // Если публикации нет ни в Redux, ни в mock,
  // запрашиваем её (понадобится для Backend)
  useEffect(() => {
    if (postId && !post) {
      dispatch(fetchPostById(postId));
    }
  }, [dispatch, postId, post]);

  if (!post) {
    return <p>Loading...</p>;
  }

  if (variant === 'feed') {
    return (
      <article className={styles.feedCard}>
        <PostHeader
          userId={post.userId}
          createdAt={post.createdAt}
          variant="feed"
        />

        <PostImage post={post} variant="feed" />

        <PostFeedInfo post={post} />

        {/* <PostDescription userId={post.userId} description={post.description} /> */}
      </article>
    );
  }

  return (
    <div className={styles.postCard}>
      <PostImage image={post.image} />
      <PostInfo post={post} focusComment={focusComment} />
    </div>
  );
}

export default PostCard;
