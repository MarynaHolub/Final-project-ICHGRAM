
import styles from './PostDescription.module.css';

function PostDescription({ author, description }) {
  if (!author || !description) return null;

  return (
    <p className={styles.description}>
      <span className={styles.username}>{author.username}</span>
      {description}
    </p>
  );
}

export default PostDescription;
