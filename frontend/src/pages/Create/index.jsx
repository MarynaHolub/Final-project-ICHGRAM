import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styles from './Create.module.css';
import ImageUpload from '../../components/ImageUpload';
// import { fileToDataUrl } from '../../utils/fileToDataUrl.js';
import { uploadImage } from '../../api/uploadImage';
import { createPost } from '../../redux/thunks/postThunks';
import EmojiPicker from '../../components/EmojiPicker';
import smileIcon from '../../assets/icons/smile.svg';
import UploadIcon from '../../assets/icons/uploadIcon.svg?react';
import defaultAvatar from '../../assets/icons/default-icon.svg';

import { useNavigate } from 'react-router-dom';

function Create() {
  const dispatch = useDispatch();

  const { createLoading, createError } = useSelector((state) => state.posts);

  const currentUser = useSelector((state) => state.auth.user);

  const [image, setImage] = useState(null);
  const [description, setDescription] = useState('');
  const [localError, setLocalError] = useState(null);
  const [uploadKey, setUploadKey] = useState(0);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const navigate = useNavigate();

  const handleEmojiSelect = (emoji) => {
    setDescription((prev) => prev + emoji);
    setShowEmojiPicker(false);
  };

  // Получаем выбранный файл из ImageUpload
  const handlePostImageSelect = (file) => {
    setImage(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!image) return;
    setLocalError(null);

    try {
      // Загружаем изображение в AWS S3
      const imageKey = await uploadImage(image, 'posts');

      // Создаём публикацию через Redux
      await dispatch(
        createPost({
          imageKey,
          description,
        }),
      ).unwrap();

      // Очищаем форму после успешного создания
      setImage(null);
      setDescription('');

      // Сбрасываем ImageUpload
      setUploadKey((prev) => prev + 1);

      // Закрываем модальное окно
      navigate(-1);
    } catch (error) {
      setLocalError(
        typeof error === 'string' ? error : 'Не удалось создать публикацию',
      );
    }
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.headerBorder}>
        <h2 className={styles.header}>Create new post</h2>
      </div>

      <div className={styles.content}>
        <form onSubmit={handleSubmit} className={styles.form}>
          <ImageUpload
            type="post"
            onImageSelect={handlePostImageSelect}
            key={uploadKey}
            labelClassName={styles.customLabel}
            previewPhotoClassName={styles.customPhoto}
            removeButtonClassName={styles.removeButton}
            buttonContent={<UploadIcon />}
          />

          {(localError || createError) && (
            <p className={styles.error}>{localError || createError}</p>
          )}

          <button
            type="submit"
            disabled={!image || createLoading}
            className={styles.button}
          >
            {createLoading ? 'Sharing...' : 'Share'}
          </button>
        </form>

        <div className={styles.contentRight}>
          <div className={styles.userInfo}>
            <img
              src={currentUser?.avatar || defaultAvatar}
              alt={currentUser?.username || 'User'}
              className={styles.avatar}
            />
            <span className={styles.username}>{currentUser?.username}</span>
          </div>

          <div>
            <textarea
              id="description"
              value={description}
              maxLength={200}
              onChange={(e) => setDescription(e.target.value)}
              rows="8"
              className={styles.textArea}
              placeholder="Describe what your post is about"
            />
          </div>

          <div className={styles.charCounter}>{description.length} / 200</div>

          <button
            type="button"
            onClick={() => setShowEmojiPicker((prev) => !prev)}
            className={styles.buttonEmoji}
          >
            <img
              src={smileIcon}
              alt="Choose emoji"
              className={styles.iconEmoji}
            />
          </button>
          <div className={styles.border}></div>

          {showEmojiPicker && <EmojiPicker onEmojiSelect={handleEmojiSelect} />}
        </div>
      </div>
    </div>
  );
}

export default Create;
