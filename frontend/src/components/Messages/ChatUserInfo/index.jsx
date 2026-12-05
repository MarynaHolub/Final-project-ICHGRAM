import { Link } from 'react-router-dom';
import styles from './ChatUserInfo.module.css';
import PunctIcon from '../../../assets/icons/punct.svg?react';
import defaultAvatar from '../../../assets/icons/default-icon.svg';

function ChatUserInfo({ user }) {
  if (!user) return null;

  return (
    <div className={styles.userInfo}>
      <img src={user.avatar || defaultAvatar} alt={user.username} className={styles.avatar} />

      <p className={styles.username}>{user.username}</p>

      {/* <p className={styles.bio}>{user.bio}</p> */}
      <div className={styles.usernameDesc}>
        <span>{user.username}</span>
        <PunctIcon />
        <span>ICHgram</span>
      </div>

      <Link to={`/profile/${user._id}`} className={styles.profileLink}>
        View Profile
      </Link>
    </div>
  );
}

export default ChatUserInfo;
