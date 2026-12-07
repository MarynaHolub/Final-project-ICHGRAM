
import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router-dom';

function PublicRoute() {
  const { isAuthenticated, authChecked } = useSelector(
    (state) => state.auth,
  );

  if (!authChecked) {
    return <p>Loading...</p>;
  }

  return isAuthenticated ? (
    <Navigate to="/home" replace />
  ) : (
    <Outlet />
  );
}

export default PublicRoute;
