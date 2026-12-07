import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { fetchFeedPosts } from '../../redux/thunks/postThunks';
import { selectFeedPosts } from '../../redux/selectors/selectorsPost';

import PostCard from '../../components/Post/PostCard/index.jsx';
import ConfirmIcon from '../../components/Post/ConfirmIcon/index.jsx';

import styles from './Main.module.css';

function Main() {
  const dispatch = useDispatch();

  const feedPosts = useSelector(selectFeedPosts);
  const isLoading = useSelector((state) => state.posts.feedLoading);
  const isLoaded = useSelector((state) => state.posts.feedLoaded);
  const error = useSelector((state) => state.posts.feedError);

  useEffect(() => {
    if (!isLoaded && !isLoading && !error) {
      dispatch(fetchFeedPosts());
    }
  }, [dispatch, isLoaded, isLoading, error]);

  return (
    <div className={styles.main}>
      <div className="container">
        <div className={styles.feed}>
          {isLoading ? (
            <p>Loading posts...</p>
          ) : error ? (
            <p>Failed to load posts. Please refresh the page.</p>
          ) : feedPosts.length === 0 ? (
            <p>No posts yet.</p>
          ) : (
            feedPosts.map((post) => (
              <PostCard key={post._id} postId={post._id} variant="feed" />
            ))
          )}
        </div>

        <ConfirmIcon />
      </div>
    </div>
  );
}

export default Main;



// повторный запрос при ошибке не выполняется автоматически;
// 1. При ошибке показываем сообщение, например Failed to load posts.
// 2. Не повторяем запрос автоматически — чтобы не создавать бесконечный цикл.
// 3. Пользователь обновляет страницу клавишей F5 или кнопкой браузера.
// 4. Redux создаётся заново, feedLoaded снова становится false, и Main запускает fetchFeedPosts().
// защиту от повторных запросов в fetchFeedPosts
