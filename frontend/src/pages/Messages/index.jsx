import styles from './Messages.module.css';

import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';

// Redux actions
import { addMessage } from '../../redux/slices/messagesSlice';
import {
  setActiveChat,
  updateChatFromSocket,
} from '../../redux/slices/chatsSlice';

// Thunks — асинхронные запросы к backend
import { fetchMessages } from '../../redux/thunks/messagesThunks';

// Selectors — получение нужных данных из Redux
import {
  selectAllChats,
  selectActiveChatId,
} from '../../redux/selectors/selectorsChats';

import {
  selectMessagesByChatId,
  selectIsChatMessagesLoaded,
} from '../../redux/selectors/selectorsMessages';

// Компоненты интерфейса
import ChatItem from '../../components/Messages/ChatItem/index.jsx';
import ChatHeader from '../../components/Messages/ChatHeader/index.jsx';
import ChatUserInfo from '../../components/Messages/ChatUserInfo/index.jsx';
import MessageDate from '../../components/Messages/MessageDate';
import MessageItem from '../../components/Messages/MessageItem/index.jsx';
import MessageInput from '../../components/Messages/MessageInput/index.jsx';

// Socket.IO — обмен сообщениями в реальном времени
import { socket } from '../../socket/socket';
import { useLocation } from 'react-router-dom';
import { fetchChats, getOrCreateChat } from '../../redux/thunks/chatsThunks';

function Messages() {
  const dispatch = useDispatch();

  // Локальное состояние: текст, который пользователь вводит в поле сообщения.
  // Пока сообщение не отправлено, оно хранится только в состоянии компонента.
  const [messageText, setMessageText] = useState('');
  const [sendError, setSendError] = useState('');

  const location = useLocation();
  const recipientId = location.state?.recipientId;

  // ==================================================
  // 1. ПОЛУЧЕНИЕ СОБЫТИЙ ОТ BACKEND ЧЕРЕЗ SOCKET.IO
  // ==================================================

  useEffect(() => {
    // Сервер прислал новое сообщение.
    // Добавляем его в Redux, чтобы оно сразу появилось в переписке.
    const handleNewMessage = (message) => {
      dispatch(addMessage(message));
    };

    // Сервер подтвердил, что пользователь успешно подключился
    // к комнате выбранного чата.
    const handleJoinedChat = (data) => {
      console.log('Successfully joined:', data);
    };

    // Сервер сообщил, что чат обновился после нового сообщения.
    // Обновляем информацию о чате в Redux:
    // последнее сообщение, время и другие данные.
    const handleChatUpdated = (chat) => {
      console.log('CHAT UPDATED FROM SERVER:', chat);

      dispatch(updateChatFromSocket(chat));

      console.log('Chat update dispatched');
    };

    // Подписываемся на события Socket.IO.
    socket.on('newMessage', handleNewMessage);
    socket.on('joinedChat', handleJoinedChat);
    socket.on('chatUpdated', handleChatUpdated);

    // При размонтировании компонента удаляем обработчики.
    // Это предотвращает повторные подписки и дублирование событий.
    return () => {
      socket.off('newMessage', handleNewMessage);
      socket.off('joinedChat', handleJoinedChat);
      socket.off('chatUpdated', handleChatUpdated);
    };
  }, [dispatch]);

  // ==================================================
  // 2. ПОЛУЧЕНИЕ СПИСКА ЧАТОВ ИЗ REDUX
  // ==================================================

  // Получаем все чаты текущего пользователя.
  // Данные первоначально загружаются с backend через fetchChats.
  const chats = useSelector(selectAllChats);

  const activeChatId = useSelector(selectActiveChatId);

  // Находим выбранный чат по его ID.
  // Если activeChatId пока не установлен, временно берём первый чат.
  const activeChat =
    chats.find((chat) => chat._id === activeChatId) || chats[0];

  // ==================================================
  // 3. ВЫБОР АКТИВНОГО ЧАТА
  // ==================================================

  useEffect(() => {
    // Если чат ещё не выбран, но список уже загружен,
    // автоматически выбираем первый чат.
    if (!activeChatId && chats.length > 0) {
      dispatch(setActiveChat(chats[0]._id));
    }
  }, [activeChatId, chats, dispatch]);

  // ==================================================
  // 4. ПОДКЛЮЧЕНИЕ К КОМНАТЕ ВЫБРАННОГО ЧАТА
  // ==================================================

  useEffect(() => {
    // Если чат не выбран, подключаться пока не к чему.
    if (!activeChatId) return;

    // Отправляем серверу ID чата.
    // Backend проверяет, имеет ли пользователь право
    // участвовать в этой переписке.
    const joinActiveChat = () => {
      console.log('Joining chat:', activeChatId);
      socket.emit('joinChat', activeChatId);
    };

    // Если Socket.IO подключится или переподключится,
    // снова присоединяемся к комнате выбранного чата.
    socket.on('connect', joinActiveChat);

    // Если соединение уже установлено, присоединяемся сразу.
    if (socket.connected) {
      joinActiveChat();
    }

    // Удаляем обработчик при смене активного чата
    // или размонтировании компонента.
    return () => {
      socket.off('connect', joinActiveChat);
    };
  }, [activeChatId]);

  // ==================================================
  // 5. ПЕРВОНАЧАЛЬНАЯ ЗАГРУЗКА СПИСКА ЧАТОВ
  // ==================================================

  useEffect(() => {
    const loadChats = async () => {
      // Сначала загружаем все существующие чаты
      await dispatch(fetchChats());

      // Если пришли из профиля — открываем чат с этим пользователем
      if (recipientId) {
        dispatch(getOrCreateChat(recipientId));
      }
    };

    loadChats();
  }, [dispatch, recipientId, location.key]); // location.key позволяет повторно обработать переход, даже если пользователь нажал Message у того же собеседника

  // ==================================================
  // 6. ЗАГРУЗКА ИСТОРИИ СООБЩЕНИЙ
  // ==================================================

  // Проверяем в Redux, загружалась ли история выбранного чата.
  const isMessagesLoaded = useSelector((state) =>
    selectIsChatMessagesLoaded(state, activeChatId),
  );

  useEffect(() => {
    // Загружаем историю только если:
    // 1. Выбран конкретный чат.
    // 2. Его сообщения ещё не загружались.
    //
    // fetchMessages выполняет GET /api/chats/:chatId/messages.
    if (activeChatId && !isMessagesLoaded) {
      dispatch(fetchMessages(activeChatId));
    }
  }, [activeChatId, isMessagesLoaded, dispatch]);

  // ==================================================
  // 7. ПОЛУЧЕНИЕ СООБЩЕНИЙ АКТИВНОГО ЧАТА ИЗ REDUX
  // ==================================================

  // Выбираем только те сообщения, которые относятся
  // к текущему активному чату.
  const reduxMessages = useSelector((state) =>
    selectMessagesByChatId(state, activeChatId),
  );

  const chatMessages = reduxMessages;

  // ==================================================
  // 8. ТЕКУЩИЙ ПОЛЬЗОВАТЕЛЬ И СОБЕСЕДНИК
  // ==================================================

  // Получаем данные авторизованного пользователя из authSlice.
  const currentUser = useSelector((state) => state.auth.user);

  const currentUserId = currentUser?._id;

  // В каждом чате два участника.
  // Находим того, кто не является текущим пользователем.
  const activeUser = activeChat?.participants?.find(
    (participant) => participant._id !== currentUserId,
  );

  // Последнее сообщение активного чата.
  // Сообщения отсортированы по времени в messagesAdapter.
  const lastMessage = chatMessages.at(-1);

  // ==================================================
  // 9. ОТПРАВКА НОВОГО СООБЩЕНИЯ
  // ==================================================

  const handleSendMessage = () => {
    const text = messageText.trim();

    if (!text || !activeChatId) return;

    // Скрываем предыдущую ошибку перед новой отправкой
    setSendError('');

    socket.emit(
      'sendMessage',
      {
        chatId: activeChatId,
        text,
      },
      (response) => {
        if (response.success) {
          // Очищаем поле только после подтверждения backend
          setMessageText('');
        } else {
          // Показываем причину ошибки, если сервер отклонил сообщение
          setSendError(response.message || 'Не удалось отправить сообщение');
        }
      },
    );
  };

  // ==================================================
  // 10. ОТОБРАЖЕНИЕ ИНТЕРФЕЙСА
  // ==================================================

  return (
    <div className={styles.messagesContainer}>
      {/* Левая колонка — список всех чатов */}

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

      {/* Правая колонка — содержимое выбранного чата */}

      <div className={styles.chat}>
        {/* Заголовок с именем и аватаром собеседника */}
        <div className={styles.chatHeader}>
          <ChatHeader user={activeUser} />
        </div>

        <div className={styles.chatBody}>
          {/* Информация о собеседнике */}
          <div className={styles.userInfo}>
            <ChatUserInfo user={activeUser} />
          </div>

          {/* Дата последнего сообщения */}
          <div className={styles.messageDate}>
            <MessageDate date={lastMessage?.createdAt} />
          </div>

          {/* История сообщений */}
          <div className={styles.messagesList}>
            {chatMessages.map((message) => (
              <MessageItem
                key={message._id}
                message={message}
                // REST API возвращает senderId строкой,
                // Socket.IO может вернуть senderId объектом.
                // Поэтому проверяем оба варианта.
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

        {/* Поле ввода и отправки сообщения */}
        <div className={styles.messageInput}>
          {/* Показываем уведомление, если сервер вернул ошибку */}
          {sendError && (
            <div className={styles.errorNotification} role="alert">
              {sendError}
            </div>
          )}

          <MessageInput
            value={messageText}
            onChange={(value) => {
              setMessageText(value);

              // Скрываем уведомление, когда пользователь начинает вводить текст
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
