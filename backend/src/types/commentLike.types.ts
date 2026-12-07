import type { Types } from 'mongoose';

export interface ICommentLike {
  userId: Types.ObjectId;
  commentId: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

export interface PublicCommentLike {
  _id: string;
  userId: string;
  commentId: string;
  createdAt: Date;
}