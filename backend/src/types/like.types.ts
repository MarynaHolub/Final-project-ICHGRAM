import type { Types } from 'mongoose';

export interface ILike {
  userId: Types.ObjectId;
  postId: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

export interface PublicLike {
  _id: string;
  userId: string;
  postId: string;
  createdAt: Date;
}