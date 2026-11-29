import Picker from 'emoji-picker-react';

function EmojiPicker({ onEmojiSelect }) {
  const handleEmojiClick = (emojiData) => {
    onEmojiSelect(emojiData.emoji);
  };

  return (
    <Picker
      onEmojiClick={handleEmojiClick}
      width={320}
      height={350}
      searchPlaceholder="Search emoji..."
      previewConfig={{
        showPreview: false,
      }}
    />
  );
}

export default EmojiPicker;

// Picker — готовый компонент библиотеки.
// onEmojiClick — callback, который вызывается при выборе смайлика.
// emojiData.emoji — сам символ, например 😊.
// width и height — размеры панели.
// previewConfig — отключаем предварительный просмотр выбранного эмодзи.

// import Picker from 'emoji-picker-react' — импортируем готовый компонент библиотеки под именем Picker.
// function EmojiPicker({ onEmojiSelect }) — создаём собственный компонент-обёртку. Он принимает функцию от родителя.
// handleEmojiClick — обработчик выбора эмодзи. Библиотека передаёт в него объект emojiData.
// emojiData.emoji — извлекаем из объекта сам символ и передаём его родителю.
// previewConfig — отключаем блок предварительного просмотра.