import { useDispatch, useSelector } from 'react-redux';
import styles from './PostCard.module.css';
import { useEffect } from 'react';
import { fetchPostById } from '../../../redux/thunks/postThunks';
import { postsSelectors } from '../../../redux/slices/postSlice';

function PostCard({ postId , initialPost }) {
  const dispatch = useDispatch();

// Ищем публикацию в Redux Store
  const postFromRedux = useSelector((state) =>
    postsSelectors.selectById(state, postId),
  );

    // Если в Redux нет публикации, используем моковые данные
  const post = postFromRedux || initialPost;

  useEffect(() => {
    // Запрос понадобится, когда подключим Backend
    if (postId && !post) {
      dispatch(fetchPostById(postId));
    }
  }, [dispatch, postId, post]);

  if (!post) return <p>Loading...</p>;

  return (
    <div className={styles.postCard}>
      <div className={styles.content}>
        <img src={post.image} alt="post-image" className={styles.post} />
      </div>
    </div>
  );
}

export default PostCard;
