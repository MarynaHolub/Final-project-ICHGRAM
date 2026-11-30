import styles from './PostDate.module.css';

function PostDate({ createdAt }) {
  // Если дата отсутствует, ничего не отображаем
  if (!createdAt) return null;

  // Форматируем дату
  const date = new Date(createdAt).toLocaleDateString('de-DE', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  return <div className={styles.postDate}>{date}</div>;
}

export default PostDate;