import { fetchRegisterUser } from '../../../redux/thunks/authThunks.js';
import styles from './RegisterForm.module.css';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import {
  validateUsername,
  validateEmail,
  validatePassword,
} from '../../../utils/validation.js';
import { useNavigate } from 'react-router-dom';
import { clearAuthMessages } from '../../../redux/slices/authSlice';
import { useEffect } from 'react';

function RegisterForm() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const error = useSelector((state) => state.auth.error);
  const isLoading = useSelector((state) => state.auth.registerLoading);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      await dispatch(fetchRegisterUser(data)).unwrap();
      navigate('/login');
    } catch {
      // Ошибка сохраняется в Redux и отображается ниже.
    }
  };

  useEffect(() => {
    dispatch(clearAuthMessages());
  }, [dispatch]);

  return (
    <form className={styles.registerForm} onSubmit={handleSubmit(onSubmit)}>
      <input
        className={styles.input}
        type="text"
        placeholder="Email"
        {...register('email', {
          required: 'Email is required',
          validate: validateEmail,
        })}
      />
      {errors.email && <p className={styles.error}>{errors.email.message}</p>}

      <input
        className={styles.input}
        type="text"
        placeholder="Full Name"
        {...register('name')}
      />
      {errors.name && <p className={styles.error}>{errors.name.message}</p>}

      <input
        className={styles.input}
        type="text"
        placeholder="Username"
        {...register('username', {
          required: 'Username is required',
          validate: validateUsername,
        })}
      />
      {errors.username && (
        <p className={styles.error}>{errors.username.message}</p>
      )}

      <input
        className={styles.input}
        type="password"
        placeholder="Password"
        {...register('password', {
          required: 'Password is required',
          validate: validatePassword,
        })}
      />
      {errors.password && (
        <p className={styles.error}>{errors.password.message}</p>
      )}

      {error && <p className={styles.error}>{error}</p>}

      <div className={styles.textContent}>
        <p className={styles.text}>
          People who use our service may have uploaded your contact information
          to Instagram.<span className={styles.span}>Learn More</span>
        </p>
        <p className={styles.text}>
          By signing up, you agree to our{' '}
          <span className={styles.span}>Terms</span>,
          <span className={styles.span}>Privacy Policy</span> and{' '}
          <span className={styles.span}>Cookies Policy</span>.
        </p>
      </div>

      <button type="submit" className={styles.button} disabled={isLoading}>
        {isLoading ? 'Signing up...' : 'Sign up'}
      </button>
    </form>
  );
}

export default RegisterForm;
