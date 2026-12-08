import PostHeader from '../PostHeader';
import PostComments from '../PostComments';
import PostActions from '../PostActions';
import PostDate from '../PostDate';
import CommentForm from '../CommentForm';

import styles from './PostInfo.module.css';
import { useEffect, useRef } from 'react';

function PostInfo({ post, focusComment = false }) {
  const commentInputRef = useRef(null);

  // Если открыли публикацию через кнопку комментария,
  // устанавливаем фокус на поле ввода
  useEffect(() => {
    if (focusComment) {
      commentInputRef.current?.focus();

      commentInputRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  }, [focusComment]);

  return (
    <div className={styles.postInfo}>
      <PostHeader
        userId={post.userId}
        author={post.author}
        description={post.description}
        createdAt={post.createdAt}
      />

      <div className={styles.commentsContainer}>
        <PostComments postId={post._id} />
      </div>

      <PostActions
        postId={post._id}
        variant="feed"
        onCommentClick={() => {
          commentInputRef.current?.focus();
          commentInputRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
          });
        }}
      />

      <span className={styles.postDate}>
        <PostDate createdAt={post.createdAt} />
      </span>
      <CommentForm postId={post._id} inputRef={commentInputRef} />
    </div>
  );
}

export default PostInfo;
