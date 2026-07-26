import express, { Express, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import 'express-async-errors';
import { Server } from 'socket.io';
import http from 'http';

// Load environment variables
dotenv.config();

// Import middleware
import { errorHandler } from '@middleware/errorHandler';
import { requestLogger } from '@middleware/requestLogger';
import { authMiddleware } from '@middleware/auth';
import { rateLimiter } from '@middleware/rateLimiter';

// Import routes
import authRoutes from '@routes/auth';
import userRoutes from '@routes/user';
import callRoutes from '@routes/call';
import ratingRoutes from '@routes/rating';
import voiceClubRoutes from '@routes/voiceClub';
import contentRoutes from '@routes/content';
import analyticsRoutes from '@routes/analytics';
import aiPracticeRoutes from '@routes/aiPractice';

// Import services
import { db } from '@config/database';
import { redis } from '@config/redis';

const app: Express = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    methods: ['GET', 'POST'],
  },
});

const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use(cors());
app.use(requestLogger);
app.use(rateLimiter);

// Health check endpoint
app.get('/health', (req: Request, res: Response) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// API v1 routes
const apiV1 = express.Router();

// Public routes
apiV1.use('/auth', authRoutes);
apiV1.use('/content', contentRoutes);

// Protected routes
apiV1.use(authMiddleware);
apiV1.use('/users', userRoutes);
apiV1.use('/calls', callRoutes);
apiV1.use('/ratings', ratingRoutes);
apiV1.use('/voice-clubs', voiceClubRoutes);
apiV1.use('/analytics', analyticsRoutes);
apiV1.use('/ai-practice', aiPracticeRoutes);

app.use('/api/v1', apiV1);

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: {
      code: 'NOT_FOUND',
      message: `Route ${req.originalUrl} not found`,
    },
  });
});

// Error handler
app.use(errorHandler);

// WebSocket Events
io.on('connection', (socket) => {
  console.log(`New WebSocket connection: ${socket.id}`);

  // Call events
  socket.on('call:offer', (data) => {
    socket.broadcast.emit('call:offer', data);
  });

  socket.on('call:answer', (data) => {
    socket.broadcast.emit('call:answer', data);
  });

  socket.on('call:ice-candidate', (data) => {
    socket.broadcast.emit('call:ice-candidate', data);
  });

  socket.on('call:end', (data) => {
    socket.broadcast.emit('call:end', data);
  });

  socket.on('disconnect', () => {
    console.log(`User disconnected: ${socket.id}`);
    socket.broadcast.emit('user:offline', { userId: socket.id });
  });
});

// Attach io to request object
app.use((req: Request, res: Response, next: NextFunction) => {
  (req as any).io = io;
  next();
});

// Database connection
db.connect()
  .then(() => {
    console.log('✓ Database connected');
  })
  .catch((err) => {
    console.error('✗ Database connection failed:', err);
    process.exit(1);
  });

// Redis connection
redis
  .connect()
  .then(() => {
    console.log('✓ Redis connected');
  })
  .catch((err) => {
    console.error('✗ Redis connection failed:', err);
    process.exit(1);
  });

// Start server
server.listen(PORT, () => {
  console.log(`\n🚀 English Fluency Platform API`);
  console.log(`📡 Server running on http://localhost:${PORT}`);
  console.log(`🔌 WebSocket available at ws://localhost:${PORT}`);
  console.log(`\n✓ Environment: ${process.env.NODE_ENV || 'development'}`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('\n🛑 SIGTERM signal received: closing HTTP server');
  server.close(() => {
    console.log('✓ HTTP server closed');
    db.close();
    redis.disconnect();
    process.exit(0);
  });
});

export default app;
export { io };
