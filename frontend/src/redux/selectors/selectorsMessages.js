import { createSelector } from '@reduxjs/toolkit';
import { messagesAdapter } from '../slices/messagesSlice';

const messagesSelectors = messagesAdapter.getSelectors(
  (state) => state.messages,
);

// Все сообщения
export const selectAllMessages = messagesSelectors.selectAll;

// Сообщения выбранного чата
export const selectMessagesByChatId = createSelector(
  [selectAllMessages, (_, chatId) => chatId],
  (messages, chatId) =>
    messages.filter((message) => message.chatId === chatId),
);

// Проверяем, загружены ли сообщения чата
export const selectIsChatMessagesLoaded = (state, chatId) =>
  state.messages.loadedChatIds.includes(chatId);


// 1. Получает все сообщения из Redux.
// 2. Получает chatId выбранного чата.
// 3. Оставляет только сообщения этого чата.
// Проверяет, есть ли ID чата в loadedChatIds.
// Это защищает от повторной загрузки истории при переключении между чатами

