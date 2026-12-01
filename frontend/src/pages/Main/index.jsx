import { useSelector } from 'react-redux';
import styles from './Main.module.css';
import { selectFeedPosts } from '../../redux/selectors/selectorsPost';
// import { useMemo } from 'react';
// import { useParams } from 'react-router-dom';
import { posts } from '../../mock.js';
import PostCard from '../../components/Post/PostCard/index.jsx';
import ConfirmIcon from '../../components/Post/ConfirmIcon/index.jsx';
// import PostModal from '../../components/Post/PostModal/index.jsx';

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
        {/* {fPosts.map((post) => (
          <div key={post._id}>
            <img src={post.image} alt="post" />
          </div>
        ))} */}

        <div className={styles.feed}>
          {fPosts.map((post) => (
            <PostCard
              key={post._id}
              postId={post._id}
              initialPost={post}
              variant="feed"
            />
          ))}
        </div>

        <ConfirmIcon />
      </div>
    </div>
  );
}
export default Main;
