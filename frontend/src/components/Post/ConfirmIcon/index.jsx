import confirmIcon from '../../../assets/icons/confirmIcon.svg';
import styles from './ConfirmIcon.module.css';

function ConfirmIcon() {
  return (
    <div className="container">
      <div className={styles.confirmIcon}>
        <img src={confirmIcon} alt="icon" className={styles.img} />
        <p className={styles.title}>You've seen all the updates</p>
        <p className={styles.text}>You have viewed all new publications</p>
      </div>
    </div>
  );
}

export default ConfirmIcon;
