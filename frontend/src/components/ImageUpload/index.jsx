import { useEffect, useState } from 'react';
import styles from './ImageUpload.module.css';
import { validateImage } from '../../utils/validateImage';

function ImageUpload({
  onImageSelect,
  type = 'post',
  labelClassName = '',
  previewPhotoClassName = '',
  removeButtonClassName = '',
  buttonContent = 'New photo',
}) {
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  const handleChange = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    // Очищаем предыдущую ошибку
    setError('');

    // Проверяем изображение
    const result = await validateImage(file, type);

    if (!result.isValid) {
      setError(result.error);
      e.target.value = '';
      return;
    }

    // Удаляем предыдущее превью, если оно было
    if (preview) {
      URL.revokeObjectURL(preview);
    }

    // Создаём preview
    const imageUrl = URL.createObjectURL(file);

    setPreview(imageUrl);

    // Передаём файл родителю
    onImageSelect(file);
  };

  const handleRemove = () => {
    if (preview) {
      URL.revokeObjectURL(preview); // освобождать память через URL.revokeObjectURL()
    }

    setPreview(null);
    setError('');
    onImageSelect(null);
  };

  return (
    <div className={styles.upload}>
      {!preview && (
      <label className={`${styles.label} ${labelClassName}`}>
        {buttonContent}
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleChange}
          hidden
        />
      </label>)}

      {preview && (
        <div className={styles.preview}>
          <img
            src={preview}
            alt="Preview"
            className={`${styles.previewPhoto} ${previewPhotoClassName}`}
          />

          <button type="button" onClick={handleRemove} className={removeButtonClassName}>
            Remove
          </button>
        </div>
      )}

      {error && <p className={styles.error}>{error}</p>}
    </div>
  );
}

export default ImageUpload;
