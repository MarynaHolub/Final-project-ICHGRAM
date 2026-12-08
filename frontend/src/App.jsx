import { Route, Routes, useLocation } from 'react-router-dom';
import './App.css';
import Layout from './components/Layout';
import Main from './pages/Main';
import Explore from './pages/Explore';
import Messages from './pages/Messages';
import Profile from './pages/Profile';
import Login from './pages/LogIn';
import Register from './pages/Register';
import RouteRedirect from './components/RouteRedirect';
import PublicRoute from './components/PublicRoute';
import PrivateRoute from './components/PrivateRoute';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import EditProfile from './pages/EditProfile';
import PostModal from './components/Post/PostModal';
import CreatePostModal from './components/Post/CreatePostModal';
import NotFound from './pages/NotFound/';
import SocketManager from './components/SocketManager';

function App() {
  const location = useLocation();
  const backgroundLocation = location.state?.backgroundLocation;
  return (
    <>
      <SocketManager />
      <div className="app">
        <Routes location={backgroundLocation || location}>
          <Route path="/" element={<RouteRedirect />} />

          <Route element={<PublicRoute />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
          </Route>

          <Route element={<PrivateRoute />}>
            <Route element={<Layout />}>
              {/* <Route path="/" element={<Layout />}> */}
              <Route path="/home" element={<Main />} />
              <Route path="/explore" element={<Explore />} />
              <Route path="/messages" element={<Messages />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/profile/edit" element={<EditProfile />} />
              <Route path="/profile/:id" element={<Profile />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Route>
        </Routes>

        {backgroundLocation && (
          <Routes>
            <Route path="/post/:id" element={<PostModal />} />
            <Route path="/create" element={<CreatePostModal />} />
          </Routes>
        )}
      </div>
    </>
  );
}

export default App;
