import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { fetchResetPassword } from '../../../redux/thunks/authThunks';
import styles from './ResetPasswordForm.module.css';
import { validatePassword } from '../../../utils/validation';
import { useEffect } from 'react';
import { clearAuthMessages } from '../../../redux/slices/authSlice';

function ResetPasswordForm() {
  const dispatch = useDispatch();

  const error = useSelector((state) => state.auth.error);
  const successMessage = useSelector((state) => state.auth.successMessage);
  const isLoading = useSelector((state) => state.auth.resetPasswordLoading);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      await dispatch(fetchResetPassword(data)).unwrap();
    } catch {
      // Ошибка сохраняется в Redux и отображается ниже.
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

      <input
        className={styles.input}
        type="password"
        placeholder="New password"
        {...register('newPassword', {
          required: 'New password is required',
          validate: validatePassword,
        })}
      />
      {errors.newPassword && (
        <p className={styles.error}>{errors.newPassword.message}</p>
      )}

      {error && <p className={styles.error}>{error}</p>}

      {successMessage && <p className={styles.success}>{successMessage}</p>}

      <button type="submit" className={styles.button} disabled={isLoading}>
        {isLoading ? 'Resetting...' : 'Reset password'}
      </button>
    </form>
  );
}

export default ResetPasswordForm;
