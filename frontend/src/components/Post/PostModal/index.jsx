import PostCard from '../PostCard';
import styles from './PostModal.module.css';

function PostModal({ postId, initialPost, onClose }) {
  return (
    // Закрытие окна при клике на затемнённую область.
    // stopPropagation(), чтобы клик внутри окна не закрывал ег
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose}>×</button>

        <PostCard postId={postId} initialPost={initialPost} />
      </div>
    </div>
  );
}

export default PostModal;
