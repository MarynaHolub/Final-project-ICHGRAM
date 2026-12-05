import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import panelStyles from '../Panel.module.css';
import styles from './SearchPanel.module.css';
import { fetchUsers } from '../../../redux/thunks/userThunks';
import { selectAllUsers } from '../../../redux/slices/userSlice.js';
import defaultAvatar from '../../../assets/icons/default-icon.svg';

function SearchPanel({ isOpen, onClose }) {
  const [searchedWord, setSearchedWord] = useState('');

  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Получаем пользователей из Redux
 const users = useSelector(selectAllUsers);

  useEffect(() => {
    // Загружаем пользователей, если Redux пока пустой
    if (isOpen && users.length === 0) {
      dispatch(fetchUsers());
    }
  }, [isOpen, users.length, dispatch]);

  // Подготавливаем поисковый запрос
  const searchQuery = searchedWord.trim().toLowerCase();

  // Ищем совпадения по имени или username
  const filteredUsers = searchQuery
    ? users.filter(
        (user) =>
          user.name.toLowerCase().includes(searchQuery) ||
          user.username.toLowerCase().includes(searchQuery),
      )
    : [];

  return (
    <div>
      {isOpen && <div className={panelStyles.overlay} onClick={onClose} />}

      <div className={`${panelStyles.panel} ${isOpen ? panelStyles.open : ''}`}>
        <div className={styles.searchPanel}>
          <p className={styles.title}>Search</p>

          <div className={styles.inputWrapper}>
            <input
              className={styles.input}
              type="text"
              placeholder="Search"
              value={searchedWord}
              onChange={(event) => setSearchedWord(event.target.value)}
            />

            {searchedWord && (
              <button
                className={styles.clearButton}
                type="button"
                onClick={() => setSearchedWord('')}
                aria-label="Clear search"
              >
                ×
              </button>
            )}
          </div>

          {searchQuery ? (
            <div>
              <p className={styles.titleRecent}>Recent</p>

              {filteredUsers.length > 0 ? (
                <div className={styles.results}>
                  {filteredUsers.map((user) => (
                    // <div className={styles.userItem} key={user._id}>
                    <div
                      className={styles.userItem}
                      key={user._id}
                      onClick={() => {
                        navigate(`/profile/${user._id}`);
                        onClose();
                        setSearchedWord('');
                      }}
                    >
                      <img
                        className={styles.avatar}
                        src={user.avatar || defaultAvatar}
                        alt={user.username}
                      />

                      <div className={styles.userInfo}>
                        <p>{user.name}</p>
                        <span>@{user.username}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p>No users found</p>
              )}
            </div>
          ) : (
            <p className={styles.titleRecent}>Recent</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default SearchPanel;
