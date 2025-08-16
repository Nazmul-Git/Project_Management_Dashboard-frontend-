import { Task } from '@/types/task';
import { io } from 'socket.io-client';

const socket = io(process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:3001', {
  autoConnect: false,
});

export const connectSocket = (userId: string) => {
  socket.auth = { userId };
  socket.connect();
};

export const subscribeToTaskUpdates = (callback: (task: Task) => void) => {
  socket.on('taskUpdate', callback);
  return () => {
    socket.off('taskUpdate', callback);
  };
};

export const notifyTaskUpdate = (task: Task) => {
  socket.emit('updateTask', task);
};