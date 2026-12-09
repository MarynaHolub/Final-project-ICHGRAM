import PostHeader from '../PostHeader';
import PostComments from '../PostComments';
import PostActions from '../PostActions';
import PostDate from '../PostDate';
import CommentForm from '../CommentForm';

import styles from './PostInfo.module.css';
import { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { updatePost } from '../../../redux/thunks/postThunks';
import defaultAvatar from '../../../assets/icons/default-icon.svg';

function PostInfo({ post, focusComment = false }) {
  const commentInputRef = useRef(null);

  const dispatch = useDispatch();

  const [isEditing, setIsEditing] = useState(false);
  const [editedDescription, setEditedDescription] = useState(
    post.description || '',
  );

  const [updateError, setUpdateError] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    setUpdateError(null);

    try {
      await dispatch(
        updatePost({
          postId: post._id,
          data: { description: editedDescription },
        }),
      ).unwrap();

      setIsEditing(false);
    } catch (error) {
      setUpdateError(
        typeof error === 'string' ? error : 'Не удалось обновить публикацию',
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setEditedDescription(post.description || '');
    setUpdateError(null);
    setIsEditing(false);
  };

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
        postId={post._id}
        userId={post.userId}
        author={post.author}
        createdAt={post.createdAt}
        onEdit={() => {
          setEditedDescription(post.description || '');
          setIsEditing(true);
        }}
      />

      {isEditing ? (
        <div className={styles.editDescription}>
          <textarea
            className={styles.textArea}
            value={editedDescription}
            maxLength={2200}
            onChange={(e) => setEditedDescription(e.target.value)}
            autoFocus
          />

          {updateError && <p className={styles.error}>{updateError}</p>}

          <div className={styles.editButtons}>
            <button
              className={styles.button}
              onClick={handleSave}
              disabled={
                isSaving || editedDescription === (post.description || '')
              }
            >
              {isSaving ? 'Saving...' : 'Save'}
            </button>

            <button
              onClick={handleCancel}
              disabled={isSaving}
              className={styles.button}
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        post.description && (
          <div className={styles.postDescription}>
            <img src={post.author?.avatar || defaultAvatar} alt="avatar" className={styles.avatar} />

            <p>
              <span className={styles.username}>{post.author?.username}</span>
              {post.description}
            </p>
          </div>
        )
      )}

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
