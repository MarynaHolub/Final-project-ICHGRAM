import styles from './MessageInput.module.css';

function MessageInput({ value, onChange, onSend }) {
  return (
    <form
      className={styles.messageInput}
      onSubmit={(e) => {
        e.preventDefault();
        onSend();
      }}
    >
      <input
        type="text"
        name='text'
        placeholder="Write a message..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={styles.input}
      />

    </form>
  );
}

export default MessageInput;