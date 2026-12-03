import { useNavigate } from 'react-router-dom';
import Create from '../../../pages/Create';
import styles from './CreatePostModal.module.css';

function CreateModal() {
  const navigate = useNavigate();

  const handleClose = () => {
    navigate(-1);
  };

  return (
    <div className={styles.overlay} onClick={handleClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <Create onClose={handleClose} />
      </div>
    </div>
  );
}

export default CreateModal;
