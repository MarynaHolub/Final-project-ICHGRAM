import { CustomError } from '../errors/CustomError.js';
import type { NextFunction, Request, Response } from 'express';

import User from '../models/User.js';

import type {
  CreateUserBody,
  LoginUserBody,
  PublicUser,
} from '../types/user.types.js';
import type { HydratedDocument } from 'mongoose';
import type { IUser } from '../types/user.types.js';

const toPublicUser = (user: HydratedDocument<IUser>): PublicUser => ({
  _id: user._id.toString(),
  name: user.name,
  username: user.username,
  email: user.email,
  avatar: user.avatar,
  bio: user.bio,
  website: user.website,
});

// getUsers
export async function getUsers(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const users = await User.find();

    const publicUsers = users.map((user) => toPublicUser(user));

    res.status(200).json(publicUsers);
  } catch (error: unknown) {
    next(error instanceof Error ? error : new Error('Failed to get users'));
  }
}
