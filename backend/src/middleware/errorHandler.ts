import { CustomError } from '../errors/CustomError.js';
import { Request, Response, NextFunction } from 'express';

const errorHandler = (
  err: Error | CustomError,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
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
