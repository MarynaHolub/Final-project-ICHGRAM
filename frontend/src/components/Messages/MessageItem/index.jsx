import styles from './MessageItem.module.css';
import defaultAvatar from '../../../assets/icons/default-icon.svg';

function MessageItem({ message, isOwn, currentUser, activeUser }) {
  const time = new Date(message.createdAt).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  const avatar = isOwn ? currentUser?.avatar : activeUser?.avatar;

  return (
    <div className={`${styles.message} ${isOwn ? styles.own : styles.other}`}>
      {!isOwn && (
        <div className={styles.messageRow}>
          <img
            src={avatar || defaultAvatar}
            alt={activeUser?.username}
            className={styles.avatar}
          />
          <div className={styles.bubble}>
            <p className={styles.text}>{message.text}</p>
            <span className={styles.time}>{time}</span>
          </div>
        </div>
      )}

      {isOwn && (
        <div className={styles.messageRow}>
          <div className={styles.bubble}>
            <p className={styles.textOwn}>{message.text}</p>
            <span className={styles.timeOwn}>{time}</span>
          </div>
          <img
            src={avatar || defaultAvatar}
            alt={currentUser?.username}
            className={styles.avatar}
          />
        </div>
      )}
    </div>
  );
}

export default MessageItem;
