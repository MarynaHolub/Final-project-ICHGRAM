


import styles from './MessageDate.module.css';

function MessageDate({ date }) {
  if (!date) return null;

const formattedDate = new Date(date).toLocaleString('en-US', {
  month: 'short',
  day: '2-digit',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  hour12: true,
});

  return <div className={styles.date}>{formattedDate}</div>;
}

export default MessageDate;