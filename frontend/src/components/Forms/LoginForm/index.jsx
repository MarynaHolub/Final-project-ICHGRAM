import { fetchLoginUser } from '../../../redux/thunks/authThunks.js';
import styles from './LoginForm.module.css';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { validateLogin, validatePassword } from '../../../utils/validation.js';
import { useNavigate } from 'react-router-dom';
import { clearAuthMessages } from '../../../redux/slices/authSlice';
import { useEffect } from 'react';

function LoginForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const error = useSelector((state) => state.auth.error);
  const isLoading = useSelector((state) => state.auth.loginLoading);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      await dispatch(fetchLoginUser(data)).unwrap();
      navigate('/home');
    } catch {
      // Ошибка уже сохранена в Redux и отображается ниже.
    }
  };

  useEffect(() => {
    dispatch(clearAuthMessages());
  }, [dispatch]);

  return (
    <form className={styles.loginForm} onSubmit={handleSubmit(onSubmit)}>
      <input
        className={styles.input}
        type="text"
        placeholder="Username, or email"
        {...register('login', {
          required: 'Username, or email are required',
          validate: validateLogin,
        })}
      />

      {errors.login && <p className={styles.error}>{errors.login.message}</p>}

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

      <button type="submit" className={styles.button} disabled={isLoading}>
        {isLoading ? 'Logging in...' : 'Log in'}
      </button>
    </form>
  );
}

export default LoginForm;
