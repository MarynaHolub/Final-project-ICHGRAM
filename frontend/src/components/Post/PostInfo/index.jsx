import PostHeader from '../PostHeader';

import PostComments from '../PostComments';
import PostActions from '../PostActions';
import PostDate from '../PostDate';
import CommentForm from '../CommentForm';

import styles from './PostInfo.module.css';

function PostInfo({ post }) {
  return (
    <div className={styles.postInfo}>
      <PostHeader userId={post.userId} description={post.description} />



      <PostComments postId={post._id} />

      <PostActions postId={post._id} />

      <PostDate createdAt={post.createdAt} />

      <CommentForm postId={post._id} />
    </div>
  );
}

export default PostInfo;