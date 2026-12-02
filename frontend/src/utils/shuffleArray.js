
export const shuffleArray = (array) => {
  // Создаём копию, чтобы не изменять исходный массив
  const shuffled = [...array];

  // Проходим по массиву с конца к началу
  for (let i = shuffled.length - 1; i > 0; i--) {
    // Выбираем случайный индекс от 0 до i
    const j = Math.floor(Math.random() * (i + 1));

    // Меняем элементы местами
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
};

// Fisher–Yates перемешивает массив равномерно — у каждого возможного порядка одинаковая вероятность