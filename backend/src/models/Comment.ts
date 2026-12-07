
import mongoose, { Schema } from 'mongoose';
import type { IComment } from '../types/comment.types.js';

const commentSchema = new Schema<IComment>(
  {
    postId: {
      type: Schema.Types.ObjectId,
      ref: 'Post',
      required: true,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    text: {
      type: String,
      required: true,
      trim: true,
      maxlength: 2200,
    },
  },
  {
    timestamps: true,
  },
);

const Comment = mongoose.model<IComment>('Comment', commentSchema);

export default Comment;
