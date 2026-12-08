import mongoose, { Schema } from 'mongoose';
const chatSchema = new Schema({
    participants: {
        type: [Schema.Types.ObjectId],
        ref: 'User',
        required: true,
        validate: {
            validator: (value) => value.length === 2 &&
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
}, {
    timestamps: true,
});
const Chat = mongoose.model('Chat', chatSchema);
export default Chat;
//# sourceMappingURL=Chat.js.map