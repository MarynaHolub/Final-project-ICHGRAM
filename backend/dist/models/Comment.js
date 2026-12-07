import mongoose, { Schema } from 'mongoose';
const commentSchema = new Schema({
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
}, {
    timestamps: true,
});
const Comment = mongoose.model('Comment', commentSchema);
export default Comment;
//# sourceMappingURL=Comment.js.map