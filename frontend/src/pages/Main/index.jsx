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
  const error = useSelector((state) => state.posts.feedError);

  // Загружаем публикации из backend
  useEffect(() => {
    dispatch(fetchFeedPosts());
  }, [dispatch]);

  return (
    <div className={styles.main}>
      <div className="container">
        <div className={styles.feed}>
          {isLoading ? (
            <p>Loading posts...</p>
          ) : error ? (
            <p>{error}</p>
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

// import { useSelector } from 'react-redux';
// import styles from './Main.module.css';
// import { selectFeedPosts } from '../../redux/selectors/selectorsPost';
// // import { useMemo } from 'react';
// // import { useParams } from 'react-router-dom';
// import { posts } from '../../mock.js';
// import PostCard from '../../components/Post/PostCard/index.jsx';
// import ConfirmIcon from '../../components/Post/ConfirmIcon/index.jsx';
// // import PostModal from '../../components/Post/PostModal/index.jsx';

// // Пока Backend не подключён
// const USE_MOCK_DATA = true;

// function Main() {
//   // Получаем публикации из Redux
//   const feedPosts = useSelector(selectFeedPosts);

//   // Пока используем моковые данные
//   const mockFeedPosts = posts;

//   // Выбираем источник данных
//   const fPosts = USE_MOCK_DATA ? mockFeedPosts : feedPosts;

//   return (
//     <div className={styles.main}>
//       <div className="container">
//         {/* {fPosts.map((post) => (
//           <div key={post._id}>
//             <img src={post.image} alt="post" />
//           </div>
//         ))} */}

//         <div className={styles.feed}>
//           {fPosts.map((post) => (
//             <PostCard
//               key={post._id}
//               postId={post._id}
//               initialPost={post}
//               variant="feed"
//             />
//           ))}
//         </div>

//         <ConfirmIcon />
//       </div>
//     </div>
//   );
// }
// export default Main;
