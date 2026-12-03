import { users, messages } from '../../../mock.js';
import styles from './ChatItem.module.css';

function ChatItem({ chat, isActive, onClick }) {
  // Пока текущий пользователь — user1
  const currentUserId = 'user1';

  // Находим собеседника (не текущего пользователя)
  const otherUserId = chat.participants.find(
    (id) => id !== currentUserId,
  );

  const user = users.find((user) => user._id === otherUserId);

  // Находим сообщения этой переписки
  const chatMessages = messages
    .filter((message) => message.chatId === chat._id)
    .sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
    );

  // Последнее сообщение
  const lastMessage = chatMessages[0];

  if (!user) return null;

  // Форматируем время последнего сообщения
  const time = lastMessage
    ? new Date(lastMessage.createdAt).toLocaleTimeString('de-DE', {
        hour: '2-digit',
        minute: '2-digit',
      })
    : '';

  // Показываем, кто отправил последнее сообщение
  const messagePreview = lastMessage
    ? `${lastMessage.senderId === currentUserId ? 'You: ' : ''}${lastMessage.text}`
    : 'No messages yet';

  return (
    <button
      type="button"
      className={`${styles.chatItem} ${
        isActive ? styles.active : ''
      }`}
      onClick={onClick}
    >
      <img
        src={user.avatar}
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