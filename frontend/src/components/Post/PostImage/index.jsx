import styles from './PostImage.module.css';

function PostImage({ image }) {
  return (
    <div className={styles.imageContainer}>
      <img
        src={image}
        alt="Post"
        className={styles.image}
      />
    </div>
  );
}

export default PostImage;