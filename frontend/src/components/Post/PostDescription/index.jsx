// import { users as mockUsers } from '../../../mock.js';
import { useSelector } from 'react-redux';
import { selectUserById } from '../../../redux/slices/userSlice.js';
import styles from './PostDescription.module.css';

function PostDescription({ userId, description }) {
  const user = useSelector((state) => selectUserById(state, userId));

  if (!user || !description) return null;

  return (
    <p className={styles.description}>
      <span className={styles.username}>{user.username}</span>
      {description}
    </p>
  );
}

export default PostDescription;
