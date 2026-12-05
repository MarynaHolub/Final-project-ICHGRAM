import 'dotenv/config';
import mongoose from 'mongoose';
import express, { Application, Request, Response } from 'express';
import authRoutes from './routes/auth.routes.js';
import errorHandler from './middleware/errorHandler.js';

const PORT: number = Number(process.env.PORT) || 3000;
const MONGO_URL: string = String(process.env.MONGO_URL);

const app: Application = express();

app.get('/', (_req: Request, res: Response) => {
  res.send('Welcome to the ICHgram!');
});

app.use(express.json());  // middleware для обработки JSON в теле запросов
// app.use(logger)  // logger

app.use('/api/auth', authRoutes);







app.use(errorHandler);

async function start(): Promise<void> {
  try {
    await mongoose.connect(MONGO_URL);
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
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
