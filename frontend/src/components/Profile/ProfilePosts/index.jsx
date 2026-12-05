
import styles from './ProfilePosts.module.css';
import { NavLink, useLocation } from 'react-router-dom';

function ProfilePosts({ posts }) {
  const location = useLocation();

  return (
    <div className="container">
      <div className={styles.posts}>
        {posts.map((post) => (
          <NavLink
            key={post._id}
            className={styles.post}
            to={`/post/${post._id}`}
            state={{
              backgroundLocation: location,
            }}
          >
            <img
              src={post.image}
              alt={post.description || 'Post'}
              className={styles.postImage}
            />
          </NavLink>
        ))}
      </div>
    </div>
  );
}

export default ProfilePosts;
