import mongoose, { Schema } from 'mongoose';
const notificationSchema = new Schema({
    recipientId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    senderId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    type: {
        type: String,
        enum: ['like', 'comment', 'follow'],
        required: true,
    },
    postId: {
        type: Schema.Types.ObjectId,
        ref: 'Post',
        default: null,
    },
    commentId: {
        type: Schema.Types.ObjectId,
        ref: 'Comment',
        default: null,
    },
    isRead: {
        type: Boolean,
        default: false,
    },
}, { timestamps: true });
const Notification = mongoose.model('Notification', notificationSchema);
export default Notification;
//# sourceMappingURL=Notification.js.map