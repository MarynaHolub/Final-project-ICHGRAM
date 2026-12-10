import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { fetchForgotPassword } from '../../../redux/thunks/authThunks';
import styles from './ForgotPasswordForm.module.css';
import { validateLogin } from '../../../utils/validation';
import { useEffect } from 'react';
import { clearAuthMessages } from '../../../redux/slices/authSlice';

function ForgotPasswordForm() {
  const dispatch = useDispatch();

  const error = useSelector((state) => state.auth.error);
  const successMessage = useSelector((state) => state.auth.successMessage);
  const isLoading = useSelector((state) => state.auth.forgotPasswordLoading);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      await dispatch(fetchForgotPassword(data)).unwrap();
    } catch {
      // Ошибка сохраняется в Redux.
    }
  };

  useEffect(() => {
    dispatch(clearAuthMessages());
  }, [dispatch]);

  return (
    <form
      className={styles.forgotPasswordForm}
      onSubmit={handleSubmit(onSubmit)}
    >
      <input
        className={styles.input}
        type="text"
        placeholder="Email, or Username"
        {...register('login', {
          required: 'Username, or email are required',
          validate: validateLogin,
        })}
      />

      {errors.login && <p className={styles.error}>{errors.login.message}</p>}
      {error && <p className={styles.error}>{error}</p>}

      {successMessage && <p className={styles.success}>{successMessage}</p>}

      <button type="submit" className={styles.button} disabled={isLoading}>
        {isLoading ? 'Sending...' : 'Reset your password'}
      </button>
    </form>
  );
}

export default ForgotPasswordForm;
