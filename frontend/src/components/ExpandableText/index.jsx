
import { useState } from 'react';
import styles from './ExpandableText.module.css';

function ExpandableText({ text, maxLength = 100 }) {
  // Состояние раскрытия текста
  const [isExpanded, setIsExpanded] = useState(false);

  // Проверяем, превышает ли текст заданную длину
  const isLong = text.length > maxLength;

  // Определяем, какой текст отображать
  const visibleText = isExpanded
    ? text
    : text.slice(0, maxLength);

  return (
    <span className={styles.container}>
      {/* Отображаем полный или сокращённый текст */}
      {visibleText}

      {/* Кнопка появляется только для длинного текста */}
      {isLong && (
        <button
          type="button"
          className={styles.moreButton}
          onClick={() => setIsExpanded((prev) => !prev)}
        >
          {/* Меняем текст кнопки в зависимости от состояния */}
          {isExpanded ? 'less' : '... more'}
        </button>
      )}
    </span>
  );
}

export default ExpandableText;
