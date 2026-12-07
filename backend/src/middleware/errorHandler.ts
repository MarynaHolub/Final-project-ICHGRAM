import { CustomError } from '../errors/CustomError.js';
import type { Request, Response, NextFunction } from 'express';

const errorHandler = (
  err: Error | CustomError,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  // Выводим настоящую ошибку в терминал
  console.error('ERROR:', err);
  console.error('STACK:', err.stack);

  if (err instanceof CustomError) {
    res.status(err.statusCode).json({
      message: err.message,
    });
    return;
  }

  res.status(500).json({
    message: 'Server error',
  });
};

export default errorHandler;