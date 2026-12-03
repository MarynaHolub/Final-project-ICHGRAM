import { Link, NavLink } from 'react-router-dom';
import styles from './NotFound.module.css';
import loginImage from '../../assets/img/logIn.jpg';

function NotFound() {
  return (
    <div className="container">
      <div className={styles.notFound}>
        <NavLink to="/">
          <img src={loginImage} alt="login-image" className={styles.img} />
        </NavLink>
        <div>
          <h1 className={styles.title}>Oops! Page Not Found (404 Error)</h1>
          <p className={styles.text}>
            We're sorry, but the page you're looking for doesn't seem to exist.
            If you typed the URL manually, please double-check the spelling. If
            you clicked on a link, it may be outdated or broken.
          </p>

          <Link to="/home" className={styles.homeButton}>
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
