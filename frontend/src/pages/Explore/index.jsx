import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useLocation } from 'react-router-dom';

import { selectExplorePosts } from '../../redux/selectors/selectorsPost';
import { fetchExplorePosts } from '../../redux/thunks/postThunks.js';

import styles from './Explore.module.css';

function Explore() {
  const dispatch = useDispatch();
  const location = useLocation();

  const explorePosts = useSelector(selectExplorePosts);
  const isLoading = useSelector((state) => state.posts.exploreLoading);
  const isLoaded = useSelector((state) => state.posts.exploreLoaded);
  const error = useSelector((state) => state.posts.exploreError);

  useEffect(() => {
    if (!isLoaded && !isLoading && !error) {
      dispatch(fetchExplorePosts());
    }
  }, [dispatch, isLoaded, isLoading, error]);

  return (
    <div className="container">
      <div className={styles.explore}>
        {isLoading ? (
          <p>Loading posts...</p>
        ) : error ? (
          <p>Failed to load posts. Please refresh the page.</p>
        ) : explorePosts.length === 0 ? (
          <p>No posts to explore yet.</p>
        ) : (
          explorePosts.map((post) => (
            <Link
              key={post._id}
              to={`/post/${post._id}`}
              state={{ backgroundLocation: location }}
            >
              <img src={post.image} alt="post" />
            </Link>
          ))
        )}
      </div>
    </div>
  );
}

export default Explore;