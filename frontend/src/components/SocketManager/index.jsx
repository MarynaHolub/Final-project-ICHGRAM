import { useEffect } from 'react';
import { useSelector } from 'react-redux';

import { socket } from '../../socket/socket';

function SocketManager() {
  const { isAuthenticated, authChecked } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!authChecked) return;

    if (isAuthenticated) {
      socket.connect();
    } else {
      socket.disconnect();
    }

    const handleNewMessage = (message) => {
      console.log('New message received:', message);
    };

    socket.on('newMessage', handleNewMessage);

    return () => {
      socket.off('newMessage', handleNewMessage);
      socket.disconnect();
    };
  }, [isAuthenticated, authChecked]);

  return null;
}

export default SocketManager;

// - Ждёт завершения проверки авторизации.
// - Если пользователь авторизован — подключает Socket.IO.
// - Если пользователь не авторизован — отключает соединение.
// - При размонтировании компонента отключает сокет.
