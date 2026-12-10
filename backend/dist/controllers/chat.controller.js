import mongoose from 'mongoose';
import '../models/Message.js';
import Chat from '../models/Chat.js';
import User from '../models/User.js';
import { CustomError } from '../errors/CustomError.js';
import { generateDownloadUrl } from '../services/uploadService.js';
const toPublicChat = async (chat) => {
    const participants = await Promise.all(chat.participants.map(async (participant) => ({
        ...participant.toObject(),
        avatar: participant.avatar
            ? await generateDownloadUrl(participant.avatar)
            : '',
    })));
    return {
        ...chat.toObject(),
        participants,
    };
};
// Получить все чаты текущего пользователя
export const getChats = async (req, res) => {
    const userId = req.user.id;
    const chats = await Chat.find({
        participants: userId,
    })
        .populate('participants', 'name username avatar')
        .populate('lastMessage', 'senderId text createdAt')
        .sort({ updatedAt: -1 });
    const publicChats = await Promise.all(chats.map(toPublicChat));
    res.status(200).json(publicChats);
};
// Найти существующий чат или создать новый
export const getOrCreateChat = async (req, res) => {
    const userId = req.user.id;
    const { recipientId } = req.body;
    if (!recipientId || !mongoose.Types.ObjectId.isValid(recipientId)) {
        throw new CustomError('Invalid recipient ID', 400);
    }
    if (userId === recipientId) {
        throw new CustomError('You cannot create a chat with yourself', 400);
    }
    const recipient = await User.findById(recipientId);
    if (!recipient) {
        throw new CustomError('User not found', 404);
    }
    // Создаём одинаковый ключ независимо от порядка пользователей
    const participantKey = [userId, recipientId].sort().join('_');
    // Проверяем, существует ли уже чат
    let chat = await Chat.findOne({ participantKey });
    if (!chat) {
        try {
            chat = await Chat.create({
                participants: [userId, recipientId],
                participantKey,
                lastMessage: null,
            });
        }
        catch (error) {
            // Защита от одновременного создания одинакового чата
            if (typeof error === 'object' &&
                error !== null &&
                'code' in error &&
                error.code === 11000) {
                chat = await Chat.findOne({ participantKey });
            }
            else {
                throw error;
            }
        }
    }
    if (!chat) {
        throw new CustomError('Could not create chat', 500);
    }
    await chat.populate('participants', 'name username avatar');
    await chat.populate('lastMessage', 'senderId text createdAt');
    res.status(200).json(await toPublicChat(chat));
};
// const participantKey = [userId, recipientId].sort().join('_');
// Например:
// - Пользователь A начинает переписку с B.
// - Получаем ключ A_B.
// - Пользователь B начинает переписку с A.
// - После сортировки снова получаем A_B.
//# sourceMappingURL=chat.controller.js.map