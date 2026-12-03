import styles from './Messages.module.css';
import {
  chats as chatsMock,
  users as usersMock,
  messages as messagesMock,
} from '../../mock.js';
import { addMessage } from '../../redux/slices/messagesSlice';
import ChatItem from '../../components/Messages/ChatItem/index.jsx';
import ChatHeader from '../../components/Messages/ChatHeader/index.jsx';
import ChatUserInfo from '../../components/Messages/ChatUserInfo/index.jsx';
import MessageDate from '../../components/Messages/MessageDate';

import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';

import { fetchChats } from '../../redux/thunks/chatsThunks';
import { fetchMessages } from '../../redux/thunks/messagesThunks';

import { setActiveChat } from '../../redux/slices/chatsSlice';

import {
  selectAllChats,
  selectActiveChatId,
} from '../../redux/selectors/selectorsChats';

import {
  selectMessagesByChatId,
  selectIsChatMessagesLoaded,
} from '../../redux/selectors/selectorsMessages';
import MessageItem from '../../components/Messages/MessageItem/index.jsx';
import MessageInput from '../../components/Messages/MessageInput/index.jsx';

function Messages() {
  const dispatch = useDispatch();
  const [messageText, setMessageText] = useState('');

  // Получаем чаты из Redux
  const reduxChats = useSelector(selectAllChats);
  const chats = reduxChats.length ? reduxChats : chatsMock;

  const activeChatId = useSelector(selectActiveChatId);

  //   const activeChat = useSelector(selectActiveChat);
  const activeChat =
    chats.find((chat) => chat._id === activeChatId) || chats[0];

  useEffect(() => {
    if (!activeChatId && chats.length > 0) {
      dispatch(setActiveChat(chats[0]._id));
    }
  }, [activeChatId, chats, dispatch]);

  // Загружаем чаты
  useEffect(() => {
    dispatch(fetchChats());
  }, [dispatch]);

  // Получаем пользователей из Redux или mock
  const reduxUsers = useSelector((state) => state.users.users);
  const users = reduxUsers?.length ? reduxUsers : usersMock;

  // Проверяем, загружены ли сообщения активного чата
  const isMessagesLoaded = useSelector((state) =>
    selectIsChatMessagesLoaded(state, activeChatId),
  );

  // Загружаем сообщения при выборе чата
  useEffect(() => {
    if (activeChatId && !isMessagesLoaded) {
      dispatch(fetchMessages(activeChatId));
    }
  }, [activeChatId, isMessagesLoaded, dispatch]);

  // Получаем сообщения активного чата из Redux
  const reduxMessages = useSelector((state) =>
    selectMessagesByChatId(state, activeChatId),
  );
  const chatMessages = reduxMessages.length
    ? reduxMessages
    : messagesMock
        .filter((message) => message.chatId === activeChatId)
        .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));

  // Находим собеседника
  const currentUserId = 'user1';

  const otherUserId = activeChat?.participants.find(
    (id) => id !== currentUserId,
  );

  const activeUser = users.find((user) => user._id === otherUserId);
  const currentUser = users.find((user) => user._id === currentUserId);

  const lastMessage = chatMessages.at(-1);

  const handleSendMessage = () => {
  const text = messageText.trim();

  if (!text || !activeChatId) return;

  const newMessage = {
    _id: `message-${Date.now()}`,
    chatId: activeChatId,
    senderId: currentUserId,
    text,
    createdAt: new Date().toISOString(),
    isRead: false,
  };

  dispatch(addMessage(newMessage));
  setMessageText('');
};

  return (
   
     <div className={styles.messagesContainer}>
      {/* Левая колонка — список чатов */}
      <div className={styles.chats}>
        <div className={styles.header}>itcareerhub</div>

        <div className={styles.chatList}>
          {chats.map((chat) => (
            <ChatItem
              key={chat._id}
              chat={chat}
              isActive={activeChatId === chat._id}
              onClick={() => dispatch(setActiveChat(chat._id))}
            />
          ))}
        </div>
      </div>

      {/* Правая колонка — выбранный чат */}
      <div className={styles.chat}>
        <div className={styles.chatHeader}>
          <ChatHeader user={activeUser} />
        </div>

        <div className={styles.chatBody}>
          <div className={styles.userInfo}>
            <ChatUserInfo user={activeUser} />
          </div>

          <div className={styles.messageDate}>
            <MessageDate date={lastMessage?.createdAt} />
          </div>

          <div className={styles.messagesList}>
            {chatMessages.map((message) => (
              <MessageItem
                key={message._id}
                message={message}
                isOwn={message.senderId === currentUserId}
                currentUser={currentUser}
                activeUser={activeUser}
              />
            ))}
          </div>
        </div>

        <div className={styles.messageInput}>
          <MessageInput
            value={messageText}
            onChange={setMessageText}
            onSend={handleSendMessage}
          />
        </div>
      </div>
    </div>
  
  );
}

export default Messages;
