
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';

import { fetchPostById } from '../../../redux/thunks/postThunks';
import { postsSelectors } from '../../../redux/slices/postSlice';

import PostImage from '../PostImage';
import PostInfo from '../PostInfo';
import PostHeader from '../PostHeader';
import PostFeedInfo from '../PostFeedInfo';

import styles from './PostCard.module.css';

function PostCard({
  postId,
  variant = 'modal',
  focusComment = false,
}) {
  const dispatch = useDispatch();

  // Получаем публикацию из Redux по ID
  const post = useSelector((state) =>
    postsSelectors.selectById(state, postId),
  );

  console.log('POST:', post);

  // Если публикации нет в Redux, загружаем её с backend
  useEffect(() => {
    if (postId && !post) {
      dispatch(fetchPostById(postId));
    }
  }, [dispatch, postId, post]);

  if (!post) {
    return <p>Loading...</p>;
  }

  // Лента публикаций
  if (variant === 'feed') {
    return (
      <article className={styles.feedCard}>
        <PostHeader
          userId={post.userId}
          author={post.author}
          createdAt={post.createdAt}
          variant="feed"
        />

        <PostImage post={post} variant="feed" />

        <PostFeedInfo post={post} />
      </article>
    );
  }

  // Модальное окно публикации
  return (
    <div className={styles.postCard}>
      <PostImage image={post.image} />
      <PostInfo post={post} focusComment={focusComment} />
    </div>
  );
}

export default PostCard;
