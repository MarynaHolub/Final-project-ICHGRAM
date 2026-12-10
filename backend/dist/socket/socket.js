import { Server } from 'socket.io';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import cookie from 'cookie';
import Chat from '../models/Chat.js';
import Message from '../models/Message.js';
import { generateDownloadUrl } from '../services/uploadService.js';
const JWT_SECRET = process.env.JWT_SECRET;
export function initializeSocket(server) {
    const io = new Server(server, {
        cors: {
            origin: 'http://localhost:5173',
            credentials: true,
        },
    });
    // Проверка авторизации при подключении Socket.IO
    io.use((socket, next) => {
        try {
            if (!JWT_SECRET) {
                throw new Error('JWT_SECRET is not defined');
            }
            const cookies = cookie.parse(socket.handshake.headers.cookie || '');
            const token = cookies['token'];
            if (!token) {
                return next(new Error('Unauthorized'));
            }
            const decoded = jwt.verify(token, JWT_SECRET);
            if (typeof decoded === 'string' || typeof decoded.id !== 'string') {
                return next(new Error('Invalid token'));
            }
            socket.data.userId = decoded.id;
            next();
        }
        catch {
            next(new Error('Invalid or expired token'));
        }
    });
    io.on('connection', (socket) => {
        const userId = socket.data.userId;
        // Личная комната пользователя
        socket.join(`user:${userId}`);
        // Отправка сообщения
        socket.on('sendMessage', async (data, callback) => {
            try {
                // Проверяем входящие данные
                if (!data || typeof data !== 'object') {
                    callback?.({
                        success: false,
                        message: 'Invalid message data',
                    });
                    return;
                }
                const { chatId, text } = data;
                // Проверяем ID чата
                if (typeof chatId !== 'string' ||
                    !mongoose.Types.ObjectId.isValid(chatId)) {
                    callback?.({
                        success: false,
                        message: 'Invalid chat ID',
                    });
                    return;
                }
                // Проверяем текст сообщения
                if (typeof text !== 'string' || !text.trim()) {
                    callback?.({
                        success: false,
                        message: 'Message cannot be empty',
                    });
                    return;
                }
                if (text.trim().length > 2000) {
                    callback?.({
                        success: false,
                        message: 'Message is too long',
                    });
                    return;
                }
                // Проверяем, что пользователь является участником чата
                const chat = await Chat.findOne({
                    _id: chatId,
                    participants: userId,
                });
                if (!chat) {
                    callback?.({
                        success: false,
                        message: 'Chat not found or access denied',
                    });
                    return;
                }
                // Сохраняем сообщение в MongoDB
                const message = await Message.create({
                    chatId,
                    senderId: userId,
                    text: text.trim(),
                    readBy: [userId],
                });
                // Обновляем последнее сообщение в чате
                chat.lastMessage = message._id;
                await chat.save();
                // Получаем данные отправителя вместо одного ID
                const populatedMessage = await message.populate('senderId', 'name username avatar');
                const sender = populatedMessage.senderId;
                const publicMessage = {
                    ...populatedMessage.toObject(),
                    senderId: {
                        _id: sender._id.toString(),
                        name: sender.name,
                        username: sender.username,
                        avatar: sender.avatar
                            ? await generateDownloadUrl(sender.avatar)
                            : '',
                    },
                };
                // Отправляем новое сообщение участникам комнаты чата
                io.to(`chat:${chatId}`).emit('newMessage', publicMessage);
                // Получаем данные участников чата
                const populatedChat = await chat.populate({
                    path: 'participants',
                    select: 'name username avatar',
                });
                // Получаем данные последнего сообщения
                // Получаем последнее сообщение
                const populatedLastMessage = (await Message.findById(chat.lastMessage)
                    .populate('senderId', 'name username avatar')
                    .lean());
                // Преобразуем чат в обычный объект
                const chatObject = populatedChat.toObject();
                // Преобразуем аватары участников в Presigned GET URL
                const participants = await Promise.all(chatObject.participants.map(async (participant) => ({
                    ...participant,
                    avatar: participant.avatar
                        ? await generateDownloadUrl(participant.avatar)
                        : '',
                })));
                // Преобразуем аватар отправителя последнего сообщения
                let lastMessage = populatedLastMessage;
                if (lastMessage) {
                    lastMessage = {
                        ...lastMessage,
                        senderId: {
                            ...lastMessage.senderId,
                            avatar: lastMessage.senderId.avatar
                                ? await generateDownloadUrl(lastMessage.senderId.avatar)
                                : '',
                        },
                    };
                }
                const publicChat = {
                    ...chatObject,
                    participants,
                    lastMessage,
                };
                // Уведомляем обоих участников об обновлении чата
                participants.forEach((participant) => {
                    io.to(`user:${participant._id.toString()}`).emit('chatUpdated', publicChat);
                });
                // // Уведомляем обоих участников об обновлении чата
                // populatedChat.participants.forEach((participant) => {
                //   io.to(`user:${participant._id.toString()}`).emit(
                //     'chatUpdated',
                //     populatedChat,
                //   );
                // });
                // Подтверждаем frontend успешную отправку
                // Только после сохранения сообщения и обновления чата
                callback?.({
                    success: true,
                });
            }
            catch (error) {
                console.error('Error sending message:', error);
                // Сообщаем frontend об ошибке
                callback?.({
                    success: false,
                    message: 'Could not send message',
                });
            }
        });
        // Подключение к комнате чата
        socket.on('joinChat', async (chatId) => {
            try {
                if (typeof chatId !== 'string' ||
                    !mongoose.Types.ObjectId.isValid(chatId)) {
                    socket.emit('socketError', {
                        message: 'Invalid chat ID',
                    });
                    return;
                }
                // console.log('Chat ID:', chatId);
                // console.log('Current user ID:', userId);
                const chat = await Chat.findOne({
                    _id: chatId,
                    participants: userId,
                });
                if (!chat) {
                    socket.emit('socketError', {
                        message: 'Chat not found or access denied',
                    });
                    return;
                }
                socket.join(`chat:${chatId}`);
                socket.emit('joinedChat', {
                    chatId,
                    message: 'Successfully joined chat',
                });
            }
            catch (error) {
                console.error('Error joining chat:', error);
                socket.emit('socketError', {
                    message: 'Could not join chat',
                });
            }
        });
    });
    return io;
}
// Теперь у каждого авторизованного пользователя есть собственная Socket.IO-комната
// Как это работает
// 1. Frontend отправляет событие joinChat с ID чата.
// 2. Backend ищет чат в MongoDB.
// 3. Проверяет, что userId присутствует в participants.
// 4. Если пользователь участник — добавляет его в комнату chat:${chatId}.
// 5. Если нет — отправляет ошибку socketError.
//# sourceMappingURL=socket.js.map