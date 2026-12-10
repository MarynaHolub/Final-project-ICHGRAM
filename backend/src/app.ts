import 'dotenv/config';
import mongoose from 'mongoose';
import express, { Application, Request, Response } from 'express';
import errorHandler from './middleware/errorHandler.js';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import logger from './middleware/logger.js';
import authRoutes from './routes/auth.routes.js';
import userRoutes from './routes/user.routes.js';
import postRoutes from './routes/post.routes.js';
import followRoutes from './routes/follow.routes.js';
import commentRoutes from './routes/comment.routes.js';
import notificationRoutes from './routes/notification.routes.js';
import likeRoutes from './routes/like.routes.js';
import commentLikeRoutes from './routes/commentLike.routes.js';
import chatRoutes from './routes/chat.routes.js';
import { createServer } from 'http';
import { initializeSocket } from './socket/socket.js';
import uploadRoutes from './routes/upload.routes.js';


///////////////
import { HeadBucketCommand } from '@aws-sdk/client-s3';
import { s3Client, S3_BUCKET } from './config/s3.js';

const testS3Connection = async (): Promise<void> => {
  try {
    await s3Client.send(
      new HeadBucketCommand({
        Bucket: S3_BUCKET,
      }),
    );

    console.log(`AWS S3 connection successful: ${S3_BUCKET}`);
  } catch (error) {
    console.error('AWS S3 connection failed:', error);
  }
};


///////////////
const PORT: number = Number(process.env.PORT) || 3000;
const MONGO_URL: string = String(process.env.MONGO_URL);

const app: Application = express();
const httpServer = createServer(app);

app.use(
  cors({
    origin: 'http://localhost:5173',
    credentials: true, // разрешает работу с cookie
  }),
);
app.use(logger); // logger
app.get('/', (_req: Request, res: Response) => {
  res.send('Welcome to the ICHgram!');
});

app.use(express.json({ limit: '5mb' })); // middleware для обработки JSON в теле запросов
app.use(cookieParser());

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/follows', followRoutes);
app.use('/api/posts', commentRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/posts', likeRoutes);
app.use('/api/comments', commentLikeRoutes);
app.use('/api/chats', chatRoutes);
app.use('/api/upload', uploadRoutes);

app.use(errorHandler);
async function start(): Promise<void> {
  try {
    await mongoose.connect(MONGO_URL);
    console.log('Connected to MongoDB');
    // app.listen(PORT, () => {
    //   console.log(`Server running at http://localhost:${PORT}`);
    // });

    await testS3Connection();

    initializeSocket(httpServer);

    httpServer.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error('Failed to connect to MongoDB', error.message);
    } else {
      console.error('Uknown message', error);
    }
    process.exit(1);
  }
}
start();

// HTTP Server
// Общий сервер
// Express
// REST APIGET, POST, PUT, DELETE
// Socket.IO
// Real-timeОбмен сообщениями
// Теперь оба работают через один порт 3000.
