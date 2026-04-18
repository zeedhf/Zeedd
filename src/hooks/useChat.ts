import { useState, useEffect } from 'react';
import { io, Socket } from 'socket.io-client';

export function useChat(room: string) {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [messages, setMessages] = useState<any[]>([]);

  useEffect(() => {
    const newSocket = io();
    setSocket(newSocket);

    newSocket.emit('join-room', room);

    newSocket.on('new-message', (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => {
      newSocket.close();
    };
  }, [room]);

  const sendMessage = (text: string, user: any) => {
    if (socket) {
      const msg = {
        id: Math.random().toString(36).substr(2, 9),
        room,
        text,
        user,
        timestamp: Date.now(),
      };
      socket.emit('send-message', msg);
    }
  };

  return { messages, sendMessage };
}
