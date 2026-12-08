import styles from './ChatItem.module.css';
import defaultAvatar from '../../../assets/icons/default-icon.svg';

function ChatItem({ chat, isActive, onClick, currentUserId }) {
  // Находим собеседника
  const user = chat.participants.find(
    (participant) => participant._id !== currentUserId,
  );

  // Последнее сообщение из данных чата
  const lastMessage = chat.lastMessage;

  if (!user) return null;

  // Форматируем время последнего сообщения
  const time = lastMessage
    ? new Date(lastMessage.createdAt).toLocaleTimeString('de-DE', {
        hour: '2-digit',
        minute: '2-digit',
      })
    : '';

  // Показываем, кто отправил последнее сообщение
  const lastMessageSenderId =
    typeof lastMessage?.senderId === 'string'
      ? lastMessage.senderId
      : lastMessage?.senderId?._id;

  const messagePreview = lastMessage
    ? `${lastMessageSenderId === currentUserId ? 'You: ' : ''}${lastMessage.text}`
    : 'No messages yet';

  return (
    <button
      type="button"
      className={`${styles.chatItem} ${isActive ? styles.active : ''}`}
      onClick={onClick}
    >
      <img
        src={user.avatar || defaultAvatar}
        alt={user.username}
        className={styles.avatar}
      />

      <div className={styles.content}>
        <p className={styles.username}>{user.username}</p>
        <p className={styles.message}>{messagePreview}</p>
      </div>

      <span className={styles.time}>{time}</span>
    </button>
  );
}

export default ChatItem;
