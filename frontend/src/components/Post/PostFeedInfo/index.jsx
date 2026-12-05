import { useNavigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

import { comments as mockComments } from '../../../mock.js';
import { selectCommentsByPostId } from '../../../redux/selectors/selectorsComment.js';

import PostActions from '../PostActions';
import PostDescription from '../PostDescription';

import styles from './PostFeedInfo.module.css';
import ExpandableText from '../../ExpandableText/index.jsx';
import { selectAllUsers } from '../../../redux/slices/userSlice.js';

function PostFeedInfo({ post }) {
  const navigate = useNavigate();
  const location = useLocation();

  // Получаем комментарии из Redux
  const commentsFromRedux = useSelector((state) =>
    selectCommentsByPostId(state, post._id),
  );

  const comments = commentsFromRedux.length
    ? commentsFromRedux
    : mockComments.filter((comment) => comment.postId === post._id);

  // Первый комментарий
  const firstComment = comments[0];

  // Получаем пользователей
  // const usersFromRedux = useSelector((state) => state.users.users);
  // const users = usersFromRedux.length ? usersFromRedux : mockUsers;
  const users = useSelector(selectAllUsers);

  // Находим автора первого комментария
  const commentAuthor = firstComment
    ? users.find((user) => user._id === firstComment.userId)
    : null;

  // Открываем публикацию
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

      <PostDescription userId={post.userId} description={post.description} />

      {/* Первый комментарий */}
      {firstComment && commentAuthor && (
        <div className={styles.firstComment}>
          <span className={styles.username}>{commentAuthor.username}</span>
          <span className={styles.separator}></span>
          <ExpandableText text={firstComment.text} maxLength="1" />
        </div>
      )}

      {/* Все комментарии */}
      {comments.length > 0 && (
        <button
          type="button"
          className={styles.viewAllComments}
          onClick={handleCommentClick}
        >
          View all comments ({comments.length})
        </button>
      )}
    </div>
  );
}

export default PostFeedInfo;
