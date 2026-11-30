import { useNavigate, useLocation } from 'react-router-dom';

import PostActions from '../PostActions';
import styles from './PostFeedInfo.module.css';

function PostFeedInfo({ post }) {
  const navigate = useNavigate();
  const location = useLocation();

  // Открываем публикацию и сразу переходим к полю комментария
  const handleCommentClick = () => {
    navigate(`/post/${post._id}`, {
      state: {
        backgroundLocation: location,
        initialPost: post,
        focusComment: true,
      },
    });
  };

  return (
    <div className={styles.postFeedInfo}>
      <PostActions postId={post._id} onCommentClick={handleCommentClick} />

    
    </div>
  );
}

export default PostFeedInfo;
