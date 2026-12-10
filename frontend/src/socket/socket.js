import { io } from 'socket.io-client'; // Создаёт Socket.IO client



export const socket = io({
  autoConnect: false,
  withCredentials: true,
});


