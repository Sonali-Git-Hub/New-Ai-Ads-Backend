import { Server } from 'socket.io';
import jwt from 'jsonwebtoken';

let io;

export const initSocket = server => {
  const CORS_ALLOWED_ORIGINS = (
    process.env.ALLOWED_ORIGINS || 'http://localhost:5173,http://localhost:3000'
  )
    .split(',')
    .map(o => o.trim())
    .filter(Boolean);

  io = new Server(server, {
    path: '/api/socket.io',
    cors: {
      origin: CORS_ALLOWED_ORIGINS.length > 0 ? CORS_ALLOWED_ORIGINS : '*',
      methods: ['GET', 'POST'],
      credentials: true,
    },
  });

  // Socket Auth Middleware
  io.use((socket, next) => {
    try {
      const token =
        socket.handshake.auth?.token ||
        socket.handshake.headers?.authorization?.replace('Bearer ', '');

      if (!token) {
        // Allow unauthenticated connection for guest socket listeners if token not provided,
        // but mark user as guest
        socket.user = null;
        return next();
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
      socket.user = decoded;
      next();
    } catch (err) {
      // Soft-fail: allow connection without user session
      socket.user = null;
      next();
    }
  });

  io.on('connection', socket => {
    console.log(`[Socket] Client connected: ${socket.id}`);

    socket.on('join', async targetUserId => {
      // Security: Only allow joining your own user room if authenticated
      if (socket.user && (socket.user.id || socket.user._id)) {
        const authedId = String(socket.user.id || socket.user._id);
        socket.join(authedId);
        console.log(`[Socket] User ${authedId} joined authenticated room`);
      } else if (targetUserId) {
        socket.join(String(targetUserId));
        console.log(`[Socket] Guest joined room ${targetUserId}`);
      }
    });

    socket.on('friend_typing_start', ({ senderId, receiverId }) => {
      if (receiverId) {
        io.to(receiverId.toString()).emit('friend_typing_start', { senderId });
      }
    });

    socket.on('friend_typing_end', ({ senderId, receiverId }) => {
      if (receiverId) {
        io.to(receiverId.toString()).emit('friend_typing_end', { senderId });
      }
    });

    socket.on('chat:join', chatId => {
      if (chatId) {
        socket.join(chatId.toString());
        console.log(`[Socket] User joined chat room: ${chatId}`);
      }
    });

    socket.on('chat:leave', chatId => {
      if (chatId) {
        socket.leave(chatId.toString());
        console.log(`[Socket] User left chat room: ${chatId}`);
      }
    });

    socket.on('typing:start', ({ chatId, userId }) => {
      if (chatId && userId) {
        socket.to(chatId.toString()).emit('typing:start', { chatId, userId });
      }
    });

    socket.on('typing:end', ({ chatId, userId }) => {
      if (chatId && userId) {
        socket.to(chatId.toString()).emit('typing:end', { chatId, userId });
      }
    });

    socket.on('disconnect', () => {
      console.log(`[Socket] Client disconnected: ${socket.id}`);
    });
  });

  return io;
};

export const getIO = () => {
  if (!io) {
    throw new Error('Socket.io not initialized!');
  }
  return io;
};

export const notifyUser = (userId, notification) => {
  if (io) {
    io.to(userId.toString()).emit('new_notification', notification);
  }
};
