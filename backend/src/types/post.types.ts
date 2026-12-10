
import type { Types } from 'mongoose';

export interface IPost {
  userId: Types.ObjectId;
  image: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreatePostBody {
  imageKey: string;
  description: string;
}

export interface UpdatePostBody {
  imageKey?: string;
  description?: string;
}

export interface PublicPost {
  _id: string;
  userId: string;
  image: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
  author: {
    _id: string;
    name: string;
    username: string;
    avatar: string;
  };
}

