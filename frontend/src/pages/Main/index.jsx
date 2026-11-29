import { useSelector } from 'react-redux';
import styles from './Main.module.css';
import { selectFeedPosts } from '../../redux/selectors/selectorsPost';
// import { useMemo } from 'react';
// import { useParams } from 'react-router-dom';
import { posts } from '../../mock.js';

// Пока Backend не подключён
const USE_MOCK_DATA = true;

function Main() {
  // Получаем публикации из Redux
  const feedPosts = useSelector(selectFeedPosts);

  // Пока используем моковые данные
  const mockFeedPosts = posts;

  // Выбираем источник данных
  const fPosts = USE_MOCK_DATA ? mockFeedPosts : feedPosts;

  return (
    <div className={styles.main}>
      <div className="container">
        {fPosts.map((post) => (
          <div key={post._id}>
            <img src={post.image} alt="post" />
          </div>
        ))}
      </div>
    </div>
  );
}
export default Main;
