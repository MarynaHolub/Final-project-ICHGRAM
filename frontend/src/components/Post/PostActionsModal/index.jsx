import styles from './PostActionsModal.module.css';

function PostActionsModal({ isOwner, onClose, onDelete, onEdit }) {
  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={styles.modal}
        onClick={(e) => e.stopPropagation()}
      >
        {isOwner && (
          <>
            <button
              className={styles.deleteButton}
              onClick={onDelete}
            >
              Delete
            </button>

            <button
              className={styles.actionButton}
              onClick={onEdit}
            >
              Edit
            </button>
          </>
        )}

        <button className={styles.actionButton}>
          Go to post
        </button>

        <button className={styles.actionButton}>
          Copy link
        </button>

        <button
          className={styles.actionButton}
          onClick={onClose}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default PostActionsModal;