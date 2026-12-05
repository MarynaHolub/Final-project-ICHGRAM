import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

function RouteRedirect() {
  const isAuthenticated = useSelector(
    (state) => state.auth.isAuthenticated,
  );

  return (
    <Navigate to={isAuthenticated ? '/home' : '/login'} replace />
  );
}

export default RouteRedirect;