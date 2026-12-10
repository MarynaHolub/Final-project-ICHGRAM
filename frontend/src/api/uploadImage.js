
import api from './axios';

export const uploadImage = async (file, folder) => {
  // 1. Получаем MIME-тип файла
  const contentType = file.type;

  // 2. Запрашиваем у Backend разрешение на загрузку
  const response = await api.post('/upload/presigned-url', {    
    folder,
    contentType,
  });

  const { url, fields, key } = response.data;

  // 3. Формируем FormData для AWS S3
  const formData = new FormData();

  Object.entries(fields).forEach(([fieldName, value]) => {
    formData.append(fieldName, value);
  });

  // Файл добавляем последним
  formData.append('file', file);

  // 4. Загружаем файл непосредственно в S3
  const uploadResponse = await fetch(url, {
    method: 'POST',
    body: formData,
  });

  if (!uploadResponse.ok) {
    throw new Error('Failed to upload image to S3');
  }

  // 5. Возвращаем ключ изображения
  return key;
};
