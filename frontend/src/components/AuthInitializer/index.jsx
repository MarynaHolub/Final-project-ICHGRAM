import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { fetchCurrentUser } from '../../redux/thunks/authThunks';

function AuthInitializer({ children }) {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchCurrentUser());
  }, [dispatch]);

  return children;
}

export default AuthInitializer;


// useEffect запускается при монтировании компонента.
// dispatch(fetchCurrentUser()) отправляет запрос на /api/auth/me.
// Backend проверяет JWT из cookie.
// Если токен действителен, возвращает пользователя.
// Redux устанавливает isAuthenticated = true.


// AuthInitializer отправляет fetchCurrentUser(), а authSlice после ответа устанавливает authChecked: true.
// Это позволяет нам подключать Socket.IO только после завершения проверки авторизации.