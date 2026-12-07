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
  senderId: string;
  type: NotificationType;
  postId: string | null;
  commentId: string | null;
  isRead: boolean;
  createdAt: Date;
  updatedAt: Date;
  sender: {
    _id: string;
    name: string;
    username: string;
    avatar?: string;
  };
}