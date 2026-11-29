import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import ImageUpload from '../../components/ImageUpload';
import { fileToDataUrl } from '../../utils/fileToDataUrl.js';
import { createPost } from '../../redux/thunks/postThunks';
import EmojiPicker from '../../components/EmojiPicker';
import smileIcon from '../../assets/icons/smile.svg';

function Create() {
  const dispatch = useDispatch();

  const { createLoading, createError } = useSelector((state) => state.posts);

  const [image, setImage] = useState(null);

  const [description, setDescription] = useState('');
  const [localError, setLocalError] = useState(null);
  const [uploadKey, setUploadKey] = useState(0);

  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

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
      // Преобразуем File в Data URL
      const imageUrl = await fileToDataUrl(image);

      // Создаём публикацию через Redux
      await dispatch(
        createPost({
          image: imageUrl,

          description,
        }),
      ).unwrap();

      // Очищаем форму после успешного создания
      setImage(null);

      setDescription('');

      // Сбрасываем ImageUpload
      setUploadKey((prev) => prev + 1);
    } catch (error) {
      setLocalError(
        typeof error === 'string' ? error : 'Не удалось создать публикацию',
      );
    }
  };

  return (
    <div>
      <h2>Create new Post</h2>

      <form onSubmit={handleSubmit}>
        <ImageUpload
          type="post"
          onImageSelect={handlePostImageSelect}
          key={uploadKey}
        />

        <button
          type="button"
          onClick={() => setShowEmojiPicker((prev) => !prev)}
        >
          <img src={smileIcon} alt="Choose emoji" />
        </button>

        {showEmojiPicker && <EmojiPicker onEmojiSelect={handleEmojiSelect} />}

        <div>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        {(localError || createError) && <p>{localError || createError}</p>}

        <button type="submit" disabled={!image || createLoading}>
          {createLoading ? 'Sharing...' : 'Share'}
        </button>
      </form>
    </div>
  );
}

export default Create;
