
import mongoose, { Schema } from 'mongoose';
import type { IChat } from '../types/chat.types.js';

const chatSchema = new Schema<IChat>(
  {
    participants: {
      type: [Schema.Types.ObjectId],
      ref: 'User',
      required: true,
      validate: {
        validator: (value: mongoose.Types.ObjectId[]) =>
          value.length === 2 &&
          value[0].toString() !== value[1].toString(),
        message: 'A chat must have exactly two different participants',
      },
    },
    participantKey: {
      type: String,
      required: true,
      unique: true,
    },
    lastMessage: {
      type: Schema.Types.ObjectId,
      ref: 'Message',
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

const Chat = mongoose.model<IChat>('Chat', chatSchema);

export default Chat;
