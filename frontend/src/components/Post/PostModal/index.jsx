import { useLocation, useNavigate, useParams } from 'react-router-dom';
import PostCard from '../PostCard';
import styles from './PostModal.module.css';
import { useEffect } from 'react';

function PostModal() {
  const { id } = useParams(); //  позволяет сразу достать id из объекта
  const location = useLocation();
  const navigate = useNavigate();

  // Получаем публикацию из NavLink state
  const initialPost = location.state?.initialPost;
  const focusComment = location.state?.focusComment;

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
    // Закрытие окна при клике на затемнённую область.
    // stopPropagation(), чтобы клик внутри окна не закрывал ег
    <div className={styles.overlay} onClick={handleClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        {/* <button className={styles.modalButton} onClick={handleClose}>
          ×
        </button> */}

        <PostCard
          postId={id}
          initialPost={initialPost}
          variant="modal"
          focusComment={focusComment}
        />
      </div>
    </div>
  );
}

export default PostModal;

// NavLink передаёт ID через URL, Route определяет имя параметра (:id), а useParams() извлекает его в компоненте

// useParams() возвращает объект с параметрами текущего маршрута
