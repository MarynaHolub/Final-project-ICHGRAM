import type { Types } from 'mongoose';

export type NotificationType = 'like' | 'comment' | 'follow';

export interface INotification {
  recipientId: Types.ObjectId;
  senderId: Types.ObjectId;
  type: NotificationType;
  postId?: Types.ObjectId | null;
  commentId?: Types.ObjectId | null;
  isRead: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface PublicNotification {
  _id: string;
  recipientId: string;
  senderId: {
    _id: string;
    name: string;
    username: string;
    avatar?: string;
  };
  type: NotificationType;
  postId: {
    _id: string;
    image: string;
  } | null;
  commentId: string | null;
  isRead: boolean;
  createdAt: Date;
  updatedAt: Date;
}