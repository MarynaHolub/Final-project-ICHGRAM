import styles from './Explore.module.css'

import { useSelector } from 'react-redux';
import { selectExplorePosts } from '../../redux/selectors/selectorsPost';

import { posts } from '../../mock.js';


// Пока Backend не подключён
const USE_MOCK_DATA = true;

function Explore() {
  

   // Получаем публикации из Redux
    const explorePosts = useSelector(selectExplorePosts);
  
    // Пока используем моковые данные
    const mockFeedPosts = posts;
  
    // Выбираем источник данных
    const ePosts = USE_MOCK_DATA ? mockFeedPosts : explorePosts;

  return (
    <div  className={styles.explore}>
      {ePosts.map((post) => (
        <div key={post._id}>
          <img src={post.image} alt="post" />
        </div>
      ))}
    </div>
  );
}

export default Explore;