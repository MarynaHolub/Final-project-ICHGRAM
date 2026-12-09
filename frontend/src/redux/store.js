
import { configureStore, combineReducers } from '@reduxjs/toolkit';
import authReducer, { logout } from './slices/authSlice';
import userReducer from './slices/userSlice';
import postReducer from './slices/postSlice';
import followReducer from './slices/followSlice';
import commentReducer from './slices/commentSlice';
import likeReducer from './slices/likeSlice';
import commentLikeReducer from './slices/commentLikeSlice';
import notificationReducer from './slices/notificationSlice';
import chatsReducer from './slices/chatsSlice';
import messagesReducer from './slices/messagesSlice';

const appReducer = combineReducers({
  auth: authReducer,
  users: userReducer,
  posts: postReducer,
  comments: commentReducer,
  likes: likeReducer,
  commentLikes: commentLikeReducer,
  follows: followReducer,
  notifications: notificationReducer,
  chats: chatsReducer,
  messages: messagesReducer,
});

const rootReducer = (state, action) => {
  if (logout.match(action)) {     // logout.match(action) проверяет именно action нашего authSlice, а не произвольную строку
    state = undefined;      // state = undefined заставляет каждый slice вернуться к своему initialStat
  }

  return appReducer(state, action);
};

const store = configureStore({
  reducer: rootReducer,
});

export default store;
