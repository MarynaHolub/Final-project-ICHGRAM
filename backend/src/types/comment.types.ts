import type { Types } from 'mongoose';

// Комментарий в MongoDB
export interface IComment {
  postId: Types.ObjectId;
  userId: Types.ObjectId;
  text: string;
  createdAt: Date;
  updatedAt: Date;
}

// Данные для создания комментария
export interface CreateCommentBody {
  text: string;
}

// Публичный комментарий для frontend
export interface PublicComment {
  _id: string;
  postId: string;
  userId: string;
  text: string;
  createdAt: Date;
  updatedAt: Date;
  author: {
    _id: string;
    name: string;
    username: string;
    avatar?: string;
  };
}