const IMAGE_RULES = {
  avatar: {
    maxSize: 5 * 1024 * 1024,
    maxWidth: 1200,
    maxHeight: 1200,
  },

  post: {
    maxSize: 10 * 1024 * 1024,
    maxWidth: 2500,
    maxHeight: 2500,
  },
};

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export function validateImage(file, type = 'post') {
  if (!file) {
    return Promise.resolve({
      isValid: false,
      error: 'No file selected',
    });
  }

  const rules = IMAGE_RULES[type];

  if (!rules) {
    return Promise.resolve({
      isValid: false,
      error: 'Unknown image type',
    });
  }

  // Проверяем формат
  if (!ALLOWED_TYPES.includes(file.type)) {
    return Promise.resolve({
      isValid: false,
      error: 'Only JPG, PNG and WebP formats are allowed',
    });
  }

  // Проверяем вес
  if (file.size > rules.maxSize) {
    return Promise.resolve({
      isValid: false,
      error: `Image must be smaller than ${rules.maxSize / 1024 / 1024} MB`,
    });
  }

  // Проверяем разрешение
  return new Promise((resolve) => {
    const image = new Image();
    const imageUrl = URL.createObjectURL(file);

    image.onload = () => {
      URL.revokeObjectURL(imageUrl);

      if (
        image.width > rules.maxWidth ||
        image.height > rules.maxHeight
      ) {
        resolve({
          isValid: false,
          error: `Image dimensions must not exceed ${rules.maxWidth} × ${rules.maxHeight} px`,
        });
        return;
      }

      resolve({
        isValid: true,
        error: '',
      });
    };

    image.onerror = () => {
      URL.revokeObjectURL(imageUrl);

      resolve({
        isValid: false,
        error: 'Unable to read image',
      });
    };

    image.src = imageUrl;
  });
}