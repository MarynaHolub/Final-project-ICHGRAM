
import { io } from 'socket.io-client';  // Создаёт Socket.IO client

const SOCKET_URL = 'http://localhost:3000';

export const socket = io(SOCKET_URL, {
  autoConnect: false,   // Не подключается автоматически при загрузке приложения
  withCredentials: true,   // Позволяет передавать HttpOnly cookie с JWT
});
