import mongoose, { Schema } from 'mongoose';
const likeSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    postId: {
        type: Schema.Types.ObjectId,
        ref: 'Post',
        required: true,
    },
}, { timestamps: true });
// Один пользователь может поставить только один лайк на публикацию
likeSchema.index({ userId: 1, postId: 1 }, { unique: true });
const Like = mongoose.model('Like', likeSchema);
export default Like;
//# sourceMappingURL=Like.js.map