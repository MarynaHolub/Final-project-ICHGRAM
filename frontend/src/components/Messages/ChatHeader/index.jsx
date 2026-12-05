import styles from './ChatHeader.module.css';
import defaultAvatar from '../../../assets/icons/default-icon.svg';


function ChatHeader({ user }) {
  if (!user) {
    return null;
  }

  return (
    <div className={styles.chatHeader}>
      <img src={user.avatar || defaultAvatar} alt={user.username} className={styles.avatar} />
      <p className={styles.username}>{user.username}</p>
    </div>
  );
}

export default ChatHeader;
