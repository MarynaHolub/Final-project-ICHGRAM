
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

function RouteRedirect() {
  const { isAuthenticated, authChecked } = useSelector(
    (state) => state.auth,
  );

  if (!authChecked) {
    return <p>Loading...</p>;
  }

  return (
    <Navigate
      to={isAuthenticated ? '/home' : '/login'}
      replace
    />
  );
}

export default RouteRedirect;
