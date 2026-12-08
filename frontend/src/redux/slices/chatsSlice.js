import { createSlice, createEntityAdapter } from '@reduxjs/toolkit';
import { fetchChats } from '../thunks/chatsThunks';

const chatsAdapter = createEntityAdapter({
  selectId: (chat) => chat._id,
});

const initialState = chatsAdapter.getInitialState({
  isLoading: false,
  error: null,
  activeChatId: null,
});

const chatsSlice = createSlice({
  name: 'chats',
  initialState,
  reducers: {
    setActiveChat: (state, action) => {
      state.activeChatId = action.payload;
    },

    updateChatFromSocket: (state, action) => {
      const updatedChat = action.payload;

      // Обновляем чат в Redux
      chatsAdapter.upsertOne(state, updatedChat);

      // Перемещаем обновлённый чат в начало списка
      state.ids = [
        updatedChat._id,
        ...state.ids.filter((id) => id !== updatedChat._id),
      ];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchChats.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchChats.fulfilled, (state, action) => {
        state.isLoading = false;
        chatsAdapter.setAll(state, action.payload);

        if (!state.activeChatId && action.payload.length > 0) {
          state.activeChatId = action.payload[0]._id;
        }
      })
      .addCase(fetchChats.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });
  },
});

export const { setActiveChat, updateChatFromSocket } = chatsSlice.actions;
export { chatsAdapter };

export default chatsSlice.reducer;

// fetchChats получает только чаты текущего пользователя.
// Сортировка показывает последние активные переписки сверху.
// activeChatId хранится в Redux.
// setActiveChat позволяет переключать выбранный чат.

// 1. chatsSlice
// Будет отвечать за:
// - список чатов текущего пользователя;
// - выбранный чат;
// - последнее сообщение для предварительного просмотра;
// - время последнего сообщения;
// - количество непрочитанных сообщений.

// 2. messagesSlice
// Будет отвечать за:
// - загрузку сообщений конкретного чата;
// - отправку сообщения;
// - получение новых сообщений через Socket.IO;
// - изменение статуса прочтения;
// - добавление нового сообщения в Redux.
