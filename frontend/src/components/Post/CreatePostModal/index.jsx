import { useNavigate } from 'react-router-dom';
import Create from '../../../pages/Create';
import styles from './CreatePostModal.module.css';
import { useEffect } from 'react';

function CreateModal() {
  const navigate = useNavigate();

  const handleClose = () => {
    navigate(-1);
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        navigate(-1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [navigate]);

  return (
    <div className={styles.overlay} onClick={handleClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <Create onClose={handleClose} />
      </div>
    </div>
  );
}

export default CreateModal;
