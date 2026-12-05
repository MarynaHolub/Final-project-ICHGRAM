import mongoose, { Schema } from 'mongoose';
import type { IPost } from '../types/post.types.js';

const postSchema = new Schema<IPost>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 2200,
      default: '',
    },
  },
  {
    timestamps: true,
  },
);

const Post = mongoose.model<IPost>('Post', postSchema);

export default Post;