import PostHeader from '../PostHeader';
import PostComments from '../PostComments';
import PostActions from '../PostActions';
// import PostDate from '../PostDate';
import CommentForm from '../CommentForm';

import styles from './PostInfo.module.css';
import { useRef } from 'react';

function PostInfo({ post }) {
  const commentInputRef = useRef(null);
  return (
    <div className={styles.postInfo}>
      <PostHeader userId={post.userId} description={post.description} createdAt={post.createdAt} />

      <PostComments postId={post._id} />

      <PostActions
        postId={post._id}
        createdAt={post.createdAt}
        onCommentClick={() => {
          commentInputRef.current?.focus();
          commentInputRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
          });
        }}
      />

      {/* <PostDate createdAt={post.createdAt} /> */}

      <CommentForm postId={post._id} inputRef={commentInputRef} />
    </div>
  );
}

export default PostInfo;
