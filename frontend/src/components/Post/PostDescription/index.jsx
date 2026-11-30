import { users as mockUsers } from '../../../mock.js';
import { useSelector } from 'react-redux';

import styles from './PostDescription.module.css';

function PostDescription({ userId, description }) {
  const usersFromRedux = useSelector((state) => state.users.users);
  const users = usersFromRedux.length ? usersFromRedux : mockUsers;

  const user = users.find((user) => user._id === userId);

  if (!user || !description) return null;

  return (
    <p className={styles.description}>
      <span className={styles.username}>{user.username}</span>{' '}
      {description}
    </p>
  );
}

export default PostDescription;