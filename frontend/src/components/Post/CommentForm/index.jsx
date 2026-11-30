import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createComment } from '../../../redux/thunks/commentThunks';
import EmojiPicker from '../../../components/EmojiPicker';
import styles from './CommentForm.module.css';
import smileIcon from '../../../assets/icons/smile.svg';

function CommentForm({ postId, inputRef }) {
  const dispatch = useDispatch();

  // Текст нового комментария
  const [text, setText] = useState('');

  // Показываем или скрываем EmojiPicker
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  // Состояние отправки комментария
  const actionLoading = useSelector((state) => state.comments.actionLoading);

  // Добавляем выбранный эмодзи в текст
  const handleEmojiSelect = (emoji) => {
    setText((prevText) => prevText + emoji);
  };

  // Отправляем комментарий
  const handleSubmit = (e) => {
    e.preventDefault();

    // Не отправляем пустой комментарий
    if (!text.trim()) return;

    dispatch(
      createComment({
        postId,
        text: text.trim(),
      }),
    );

    // Очищаем поле после отправки
    setText('');
    setShowEmojiPicker(false);
  };

  return (
    <form className={styles.commentForm} onSubmit={handleSubmit}>
      <div className={styles.inputContainer}>

        <div className={styles.emojiWrapper}>
          <button
            type="button"
            className={styles.emojiButton}
            onClick={() => setShowEmojiPicker((prev) => !prev)}
            aria-label="Choose emoji"
          >
            <img src={smileIcon} alt="smile" className={styles.smileIcon} />
          </button>

          {showEmojiPicker && (
            <div className={styles.emojiPicker}>
              <EmojiPicker onEmojiSelect={handleEmojiSelect} />
            </div>
          )}
        </div>

        <input
          ref={inputRef}
          type="text"
          value={text}
          name='input'
          onChange={(e) => setText(e.target.value)}
          placeholder="Add comment"
          className={styles.input}
        />

        <button
          type="submit"
          className={styles.submitButton}
          disabled={!text.trim() || actionLoading}
        >
          Send
        </button>
      </div>
    </form>
  );
}

export default CommentForm;
