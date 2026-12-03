import { chatsAdapter } from '../slices/chatsSlice';

const chatsSelectors = chatsAdapter.getSelectors(
  (state) => state.chats,
);

export const selectAllChats = chatsSelectors.selectAll;

export const selectActiveChatId = (state) => state.chats.activeChatId;

export const selectActiveChat = (state) => {
  const { entities, activeChatId } = state.chats;
  return entities[activeChatId] || null;
};