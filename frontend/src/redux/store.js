import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import userReducer from './slices/userSlice';
import postReducer from './slices/postSlice';
import followReducer from './slices/followSlice';
import commentReducer from './slices/commentSlice';
import likeReducer from './slices/likeSlice';
import commentLikeReducer from './slices/commentLikeSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    users: userReducer,
    posts: postReducer,
    comments: commentReducer,
    likes: likeReducer,
    commentLikes: commentLikeReducer,
    follows: followReducer,
  },
});

export default store;
