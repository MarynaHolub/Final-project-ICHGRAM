import { useState } from 'react';
import panelStyles from '../Panel.module.css';
import styles from './SearchPanel.module.css'

function SearchPanel({ isOpen, onClose }) {
  const [searchedWord, setSearchedWord] = useState('');

  return (
    <div>
      {isOpen && (
        <div
          className={panelStyles.overlay}
          onClick={onClose}
        />
      )}

      <div
        className={`${panelStyles.panel} ${
          isOpen ? panelStyles.open : ''
        }`}
      >
        <p className={styles.title}>Search</p>

        <input
          className={styles.input}
          type="text"
          placeholder="Search"
          value={searchedWord}
          onChange={(event) => setSearchedWord(event.target.value)}
        />

        <p className={styles.title}>Recent</p>

        {/* здесь будут все найденные */}
      </div>
    </div>
  );
}

export default SearchPanel;