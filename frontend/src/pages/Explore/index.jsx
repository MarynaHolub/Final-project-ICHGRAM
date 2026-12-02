import styles from './Explore.module.css';

import { useDispatch, useSelector } from 'react-redux';
import { selectExplorePosts } from '../../redux/selectors/selectorsPost';
import { fetchFollows } from '../../redux/thunks/followThunks';
// import { posts } from '../../mock.js';
import { useEffect } from 'react';
import { fetchExplorePosts } from '../../redux/thunks/postThunks.js';
import { Link, useLocation } from 'react-router-dom';

// Пока Backend не подключён
// const USE_MOCK_DATA = true;

function Explore() {
  //  // Получаем публикации из Redux
  //   const explorePosts = useSelector(selectExplorePosts);

  //   // Пока используем моковые данные
  //   const mockFeedPosts = posts;

  //   // Выбираем источник данных
  //   const ePosts = USE_MOCK_DATA ? mockFeedPosts : explorePosts;

  const dispatch = useDispatch();
  const location = useLocation();

  // Загружаем публикации для Explore при открытии страницы
  useEffect(() => {
    const loadExplore = async () => {
      // Сначала загружаем подписки
      await dispatch(fetchFollows());

      // Затем загружаем публикации с учётом подписок
      dispatch(fetchExplorePosts());
    };

    loadExplore();
  }, [dispatch]);

  // Получаем публикации из Redux
  const explorePosts = useSelector(selectExplorePosts);

  return (
    <div className="container">
      <div className={styles.explore}>
        {explorePosts.map((post) => (
          <Link
            key={post._id}
            to={`/post/${post._id}`}
            state={{ backgroundLocation: location }}
          >
            <img src={post.image} alt="post" />
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Explore;

// fetchExplorePosts получает отфильтрованные публикации.
// upsertMany добавляет их в entities Redux.
// explorePostIds сохраняет ID этих публикаций.
// selectExplorePosts по этим ID получает сами публикации.
