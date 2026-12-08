
import type { Types } from 'mongoose';

export interface IChat {
  participants: [Types.ObjectId, Types.ObjectId];
  participantKey: string;
  lastMessage: Types.ObjectId | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateChatBody {
  recipientId: string;
}

export interface PublicChat {
  _id: string;
  participants: {
    _id: string;
    name: string;
    username: string;
    avatar: string;
  }[];
  lastMessage: {
    _id: string;
    senderId: string;
    text: string;
    createdAt: Date;
  } | null;
  createdAt: Date;
  updatedAt: Date;
}
