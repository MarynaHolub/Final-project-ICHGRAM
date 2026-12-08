import { useLocation, useNavigate } from 'react-router-dom';
import styles from './PostImage.module.css';

function PostImage({ image, post, variant = 'modal' }) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleClick = () => {
    if (variant === 'feed' && post) {
      navigate(`/post/${post._id}`, {
        state: {
          backgroundLocation: location,
          initialPost: post,
        },
      });
    }
  };

  return (
    // <div className={styles.imageContainer}>
    <div className={`${styles.imageContainer} ${
      variant === 'modal' ? styles.modalImageContainer : ''
    }`}>
      <img
        src={image || post?.image}
        alt="Post"
        className={`${styles.image} ${
          variant === 'feed' ? styles.clickable : ''
        }`}
        onClick={handleClick}
      />
    </div>
  );
}

export default PostImage;
