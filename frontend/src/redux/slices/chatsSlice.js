import { createSlice, createEntityAdapter } from '@reduxjs/toolkit';
import {
  fetchChats,
  getOrCreateChat,
} from '../thunks/chatsThunks';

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

      chatsAdapter.upsertOne(state, updatedChat);

      state.ids = [
        updatedChat._id,
        ...state.ids.filter((id) => id !== updatedChat._id),
      ];
    },
  },

  extraReducers: (builder) => {
    builder
      // Получение списка чатов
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
      })

      // Найти существующий чат или создать новый
      .addCase(getOrCreateChat.pending, (state) => {
        state.error = null;
      })
      .addCase(getOrCreateChat.fulfilled, (state, action) => {
        const chat = action.payload;

        // Сохраняем чат в Redux
        chatsAdapter.upsertOne(state, chat);

        // Перемещаем чат в начало списка
        state.ids = [
          chat._id,
          ...state.ids.filter((id) => id !== chat._id),
        ];

        // Открываем именно этот чат
        state.activeChatId = chat._id;
      })
      .addCase(getOrCreateChat.rejected, (state, action) => {
        state.error = action.payload || action.error.message;
      });
  },
});

export const { setActiveChat, updateChatFromSocket } = chatsSlice.actions;

export { chatsAdapter };

export default chatsSlice.reducer;