import mongoose, { Schema } from 'mongoose';
const postSchema = new Schema({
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
}, {
    timestamps: true,
});
const Post = mongoose.model('Post', postSchema);
export default Post;
//# sourceMappingURL=Post.js.map