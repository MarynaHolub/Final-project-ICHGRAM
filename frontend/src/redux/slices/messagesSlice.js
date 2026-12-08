import { createSlice, createEntityAdapter } from '@reduxjs/toolkit';
import { fetchMessages } from '../thunks/messagesThunks';

const messagesAdapter = createEntityAdapter({
  selectId: (message) => message._id,                        // использует MongoDB _id как уникальный идентификатор сообщения
  sortComparer: (a, b) => new Date(a.createdAt) - new Date(b.createdAt),  // автоматически сортирует сообщения по дате создания
});

const initialState = messagesAdapter.getInitialState({
  isLoading: false,
  error: null,
  loadedChatIds: [],
});

const messagesSlice = createSlice({
  name: 'messages',
  initialState,
  reducers: {
    addMessage: (state, action) => {
      messagesAdapter.addOne(state, action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMessages.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchMessages.fulfilled, (state, action) => {
        state.isLoading = false;

        messagesAdapter.upsertMany(state, action.payload);

        const chatId = action.meta.arg;

        if (!state.loadedChatIds.includes(chatId)) {
          state.loadedChatIds.push(chatId);
        }
      })
      .addCase(fetchMessages.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });
  },
});

export { messagesAdapter };
export const { addMessage } = messagesSlice.actions;
export default messagesSlice.reducer;
