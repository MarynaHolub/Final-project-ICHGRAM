import styles from './Messages.module.css';

import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

// Redux actions
import { addMessage } from '../../redux/slices/messagesSlice';
import {
  setActiveChat,
  updateChatFromSocket,
} from '../../redux/slices/chatsSlice';

// Thunks
import { fetchMessages } from '../../redux/thunks/messagesThunks';
import { fetchChats, getOrCreateChat } from '../../redux/thunks/chatsThunks';

// Selectors
import {
  selectAllChats,
  selectActiveChatId,
} from '../../redux/selectors/selectorsChats';
import {
  selectMessagesByChatId,
  selectIsChatMessagesLoaded,
} from '../../redux/selectors/selectorsMessages';

// Components
import ChatItem from '../../components/Messages/ChatItem/index.jsx';
import ChatHeader from '../../components/Messages/ChatHeader/index.jsx';
import ChatUserInfo from '../../components/Messages/ChatUserInfo/index.jsx';
import MessageDate from '../../components/Messages/MessageDate';
import MessageItem from '../../components/Messages/MessageItem/index.jsx';
import MessageInput from '../../components/Messages/MessageInput/index.jsx';

// Socket.IO
import { socket } from '../../socket/socket';

function Messages() {
  const dispatch = useDispatch();
  const location = useLocation();

  const [messageText, setMessageText] = useState('');
  const [sendError, setSendError] = useState('');

  const recipientId = location.state?.recipientId;

  // Получение событий от backend через Socket.IO
  useEffect(() => {
    // Сервер прислал новое сообщение.
    // Добавляем его в Redux, чтобы оно сразу появилось в переписке.
    const handleNewMessage = (message) => {
      dispatch(addMessage(message));
    };

    // Сервер подтвердил, что чат обновился после нового сообщения.
    // Обновляем информацию о чате в Redux: последнее сообщение и время.
    const handleChatUpdated = (chat) => {
      dispatch(updateChatFromSocket(chat));
    };

    // Отладка: сервер подтвердил подключение пользователя к комнате чата.
    // const handleJoinedChat = (data) => {
    //   console.log('Successfully joined:', data);
    // };

    // Подписываемся на события Socket.IO.
    socket.on('newMessage', handleNewMessage);
    socket.on('chatUpdated', handleChatUpdated);
    // socket.on('joinedChat', handleJoinedChat);

    // Удаляем обработчики при размонтировании компонента,
    // чтобы избежать повторных подписок и дублирования событий.
    return () => {
      socket.off('newMessage', handleNewMessage);
      socket.off('chatUpdated', handleChatUpdated);
      // socket.off('joinedChat', handleJoinedChat);
    };
  }, [dispatch]);

  // Получение чатов из Redux
  const chats = useSelector(selectAllChats);
  const activeChatId = useSelector(selectActiveChatId);

  const activeChat =
    chats.find((chat) => chat._id === activeChatId) || chats[0];

  // Автоматический выбор первого чата
  useEffect(() => {
    if (!activeChatId && chats.length > 0) {
      dispatch(setActiveChat(chats[0]._id));
    }
  }, [activeChatId, chats, dispatch]);

  // Подключение к комнате выбранного чата
  useEffect(() => {
    if (!activeChatId) return;

    // Отправляем серверу ID чата.
    // Backend проверяет, имеет ли пользователь право
    // участвовать в этой переписке.
    const joinActiveChat = () => {
      socket.emit('joinChat', activeChatId);
    };

    // При подключении или переподключении Socket.IO
    // повторно присоединяемся к комнате активного чата.
    socket.on('connect', joinActiveChat);

    // Если соединение уже установлено, присоединяемся сразу.
    if (socket.connected) {
      joinActiveChat();
    }

    return () => {
      socket.off('connect', joinActiveChat);
    };
  }, [activeChatId]);

  // Первоначальная загрузка чатов

  // Первоначальная загрузка чатов
  useEffect(() => {
    const loadChats = async () => {
      try {
        // Сначала загружаем существующие чаты пользователя.
        // unwrap() возвращает payload при успехе
        // и выбрасывает ошибку, если запрос завершился с rejected.
        await dispatch(fetchChats()).unwrap();

        // Если пользователь перешёл из профиля собеседника,
        // получаем существующий чат или создаём новый.
        if (recipientId) {
          await dispatch(getOrCreateChat(recipientId)).unwrap();
        }
      } catch {
        // Ошибка запроса уже сохранена в chatsSlice.
      }
    };

    loadChats();
  }, [dispatch, recipientId, location.key]);

  // Загрузка истории сообщений активного чата
  const isMessagesLoaded = useSelector((state) =>
    selectIsChatMessagesLoaded(state, activeChatId),
  );

  useEffect(() => {
    if (activeChatId && !isMessagesLoaded) {
      dispatch(fetchMessages(activeChatId));
    }
  }, [activeChatId, isMessagesLoaded, dispatch]);

  // Получение сообщений активного чата
  const chatMessages = useSelector((state) =>
    selectMessagesByChatId(state, activeChatId),
  );

  // Текущий пользователь и собеседник
  const currentUser = useSelector((state) => state.auth.user);
  const currentUserId = currentUser?._id;

  const activeUser = activeChat?.participants?.find(
    (participant) => participant._id !== currentUserId,
  );

  const lastMessage = chatMessages.at(-1);

  // Отправка нового сообщения через Socket.IO
  const handleSendMessage = () => {
    const text = messageText.trim();

    if (!text || !activeChatId) return;

    // Скрываем предыдущую ошибку перед новой отправкой.
    setSendError('');

    socket.emit(
      'sendMessage',
      {
        chatId: activeChatId,
        text,
      },
      (response) => {
        if (response.success) {
          // Очищаем поле только после подтверждения backend,
          // что сообщение успешно отправлено.
          setMessageText('');
        } else {
          // Если сервер отклонил сообщение, показываем причину ошибки.
          setSendError(response.message || 'Не удалось отправить сообщение');
        }
      },
    );
  };

  return (
    <div className={styles.messagesContainer}>
    
      <div className={styles.chats}>
        <div className={styles.header}>itcareerhub</div>

        <div className={styles.chatList}>
          {chats.map((chat) => (
            <ChatItem
              key={chat._id}
              chat={chat}
              isActive={activeChatId === chat._id}
              onClick={() => dispatch(setActiveChat(chat._id))}
              currentUserId={currentUserId}
            />
          ))}
        </div>
      </div>

      {/* Активный чат */}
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

          {/* История сообщений */}
          <div className={styles.messagesList}>
            {chatMessages.map((message) => (
              <MessageItem
                key={message._id}
                message={message}
                isOwn={
                  (typeof message.senderId === 'string'
                    ? message.senderId
                    : message.senderId?._id) === currentUserId
                }
                currentUser={currentUser}
                activeUser={activeUser}
              />
            ))}
          </div>
        </div>

        {/* Ввод и отправка сообщения */}
        <div className={styles.messageInput}>
          {sendError && (
            <div className={styles.errorNotification} role="alert">
              {sendError}
            </div>
          )}

          <MessageInput
            value={messageText}
            onChange={(value) => {
              setMessageText(value);

              if (sendError) setSendError('');
            }}
            onSend={handleSendMessage}
          />
        </div>
      </div>
    </div>
  );
}

export default Messages;
