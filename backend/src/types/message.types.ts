
import type { Types } from 'mongoose';

export interface IMessage {
  chatId: Types.ObjectId;
  senderId: Types.ObjectId;
  text: string;
  readBy: Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateMessageBody {
  chatId: string;
  text: string;
}

export interface PublicMessage {
  _id: string;
  chatId: string;
  senderId: string;
  text: string;
  readBy: string[];
  createdAt: Date;
  updatedAt: Date;
}
