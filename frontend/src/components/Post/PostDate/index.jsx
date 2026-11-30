import { getTimeAgo } from '../../../utils/getTimeAgo';
import styles from './PostDate.module.css';

function PostDate({ createdAt }) {
  // Если дата отсутствует, ничего не отображаем
  if (!createdAt) return null;

  // Форматируем дату
const date = getTimeAgo(createdAt);
  return <div className={styles.postDate}>{date}</div>;
}

export default PostDate;