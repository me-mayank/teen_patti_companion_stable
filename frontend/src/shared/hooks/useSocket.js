import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { socketOrigin } from '../api/endpoints';

export const useSocket = () => {
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    const socketInstance = io(socketOrigin(import.meta.env, window.location.href), {
      auth: { token: localStorage.getItem('token') },
      tryAllTransports: true,
    });

    setSocket(socketInstance);

    return () => {
      socketInstance.disconnect();
    };
  }, []);

  return socket;
};
