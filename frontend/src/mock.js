export const users = [
  {
    _id: 'user1',
    name: 'Kateryna Gunter',
    username: 'kateryna_g',
    email: 'kateryna@example.com',
    password: 'password123',
    avatar: 'https://i.pravatar.cc/300?img=47',
    bio: 'Работаю над проектом 🚀 | Web Developer',
    website: 'https://github.com',
  },
  {
    _id: 'user2',
    name: 'Anna Smith',
    username: 'anna_smith',
    email: 'anna@example.com',
    password: 'password123',
    avatar: 'https://i.pravatar.cc/300?img=44',
    bio: 'Love traveling and photography 📸',
    website: 'https://example.com',
  },
  {
    _id: 'user3',
    name: 'Alex Johnson',
    username: 'alex_johnson',
    email: 'alex@example.com',
    password: 'password123',
    avatar: 'https://i.pravatar.cc/300?img=12',
    bio: 'Frontend Developer | React enthusiast',
    website: 'https://github.com',
  },
  {
    _id: 'user4',
    name: 'Sophie Miller',
    username: 'sophie_miller',
    email: 'sophie@example.com',
    password: 'password123',
    avatar: 'https://i.pravatar.cc/300?img=49',
    bio: 'Art, coffee and everyday moments ☕',
    website: '',
  },
  {
  _id: 'user5',
  name: 'Emma Wilson',
  username: 'emma_wilson',
  email: 'emma@example.com',
  password: 'password123',
  avatar: 'https://i.pravatar.cc/300?img=32',
  bio: 'Travel, nature and photography 🌿',
  website: 'https://example.com',
},
{
  _id: 'user6',
  name: 'Daniel Brown',
  username: 'daniel_brown',
  email: 'daniel@example.com',
  password: 'password123',
  avatar: 'https://i.pravatar.cc/300?img=11',
  bio: 'Living creatively ✨',
  website: 'https://example.com',
},
];

export const posts = [
  {
    _id: 'post1',
    userId: 'user1',
    image: 'https://picsum.photos/id/1011/800/800',

    description: 'Каждый маленький шаг приближает к большой цели.',

    createdAt: '2026-11-20T10:00:00.000Z',
  },
  {
    _id: 'post2',
    userId: 'user1',
    image: 'https://picsum.photos/id/1015/800/800',

    description: 'Вдохновение можно найти повсюду.',

    createdAt: '2026-11-22T12:30:00.000Z',
  },
  {
    _id: 'post3',
    userId: 'user2',
    image: 'https://picsum.photos/id/1025/800/800',

    description: 'Meet my little friend 🐶',

    createdAt: '2026-11-21T14:00:00.000Z',
  },
  {
    _id: 'post4',
    userId: 'user2',
    image: 'https://picsum.photos/id/1035/800/800',

    description: 'New places, new experiences.',

    createdAt: '2026-11-23T09:15:00.000Z',
  },
  {
    _id: 'post5',
    userId: 'user2',
    image: 'https://picsum.photos/id/1040/800/800',

    description: 'Enjoying the little things.',

    createdAt: '2026-11-24T16:45:00.000Z',
  },
  {
  _id: 'post6',
  userId: 'user4',
  image: 'https://picsum.photos/id/1062/800/800',
  description: 'Enjoying a beautiful day! ☀️',
  createdAt: '2026-11-25T10:00:00.000Z',
},
{
  _id: 'post7',
  userId: 'user4',
  image: 'https://picsum.photos/id/1016/800/800',
  description: 'Beautiful nature 🌿',
  createdAt: '2026-11-25T10:00:00.000Z',
},
{
  _id: 'post8',
  userId: 'user4',
  image: 'https://picsum.photos/id/1018/800/800',
  description: 'A little adventure 🏔️',
  createdAt: '2026-11-26T11:00:00.000Z',
},
{
  _id: 'post9',
  userId: 'user5',
  image: 'https://picsum.photos/id/1019/800/800',
  description: 'Morning in the mountains',
  createdAt: '2026-11-26T12:00:00.000Z',
},
{
  _id: 'post10',
  userId: 'user5',
  image: 'https://picsum.photos/id/1020/800/800',
  description: 'Summer memories ☀️',
  createdAt: '2026-11-27T09:00:00.000Z',
},
{
  _id: 'post11',
  userId: 'user5',
  image: 'https://picsum.photos/id/1021/800/800',
  description: 'Exploring new places',
  createdAt: '2026-11-27T14:00:00.000Z',
},
{
  _id: 'post12',
  userId: 'user6',
  image: 'https://picsum.photos/id/1022/800/800',
  description: 'Simple moments',
  createdAt: '2026-11-28T10:00:00.000Z',
},
{
  _id: 'post13',
  userId: 'user6',
  image: 'https://picsum.photos/id/1023/800/800',
  description: 'Weekend inspiration',
  createdAt: '2026-11-28T15:00:00.000Z',
},
{
  _id: 'post14',
  userId: 'user6',
  image: 'https://picsum.photos/id/1024/800/800',
  description: 'Nature is amazing 🌲',
  createdAt: '2026-11-29T12:00:00.000Z',
},
{
  _id: 'post15',
  userId: 'user4',
  image: 'https://picsum.photos/id/1026/800/800',
  description: 'Another beautiful day',
  createdAt: '2026-11-30T10:00:00.000Z',
},
];

export const comments = [
  {
    _id: 'comment1',
    postId: 'post1',
    userId: 'user2',
    text: 'Amazing! ❤️',
    createdAt: '2026-11-20T11:00:00.000Z',
  },
  {
    _id: 'comment2',
    postId: 'post1',
    userId: 'user3',
    text: 'Keep going! 🚀',
    createdAt: '2026-11-20T12:00:00.000Z',
  },
  {
    _id: 'comment3',
    postId: 'post3',
    userId: 'user3',
    text: 'Beautiful picture!',
    createdAt: '2026-11-22T13:00:00.000Z',
  },
  {
    _id: 'comment4',
    postId: 'post3',
    userId: 'user1',
    text: 'So cute! 🥰',
    createdAt: '2026-11-21T15:00:00.000Z',
  },
  {
    _id: 'comment5',
    postId: 'post4',
    userId: 'user4',
    text: 'I want to go there too!',
    createdAt: '2026-11-23T10:00:00.000Z',
  },
];

export const likes = [
  {
    _id: 'like1',
    userId: 'user2',
    postId: 'post1',
    createdAt: '2026-11-20T10:10:00.000Z',
  },
  {
    _id: 'like2',
    userId: 'user3',
    postId: 'post1',
    createdAt: '2026-11-20T10:15:00.000Z',
  },
  {
    _id: 'like3',
    userId: 'user2',
    postId: 'post2',
    createdAt: '2026-11-22T12:45:00.000Z',
  },
  {
    _id: 'like4',
    userId: 'user1',
    postId: 'post3',
    createdAt: '2026-11-21T14:30:00.000Z',
  },
  {
    _id: 'like5',
    userId: 'user3',
    postId: 'post3',
    createdAt: '2026-11-21T14:35:00.000Z',
  },
  {
    _id: 'like6',
    userId: 'user1',
    postId: 'post4',
    createdAt: '2026-11-23T09:30:00.000Z',
  },
  {
    _id: 'like7',
    userId: 'user2',
    postId: 'post4',
    createdAt: '2026-11-23T09:40:00.000Z',
  },
  {
    _id: 'like8',
    userId: 'user4',
    postId: 'post4',
    createdAt: '2026-11-23T09:50:00.000Z',
  },
  {
    _id: 'like9',
    userId: 'user1',
    postId: 'post5',
    createdAt: '2026-11-24T17:00:00.000Z',
  },
];

export const commentLikes = [
  {
    _id: 'commentLike1',
    userId: 'user1',
    commentId: 'comment1',
    createdAt: '2026-11-20T11:10:00.000Z',
  },
  {
    _id: 'commentLike2',
    userId: 'user3',
    commentId: 'comment1',
    createdAt: '2026-11-20T11:15:00.000Z',
  },
  {
    _id: 'commentLike3',
    userId: 'user1',
    commentId: 'comment2',
    createdAt: '2026-11-20T12:10:00.000Z',
  },
  {
    _id: 'commentLike4',
    userId: 'user2',
    commentId: 'comment3',
    createdAt: '2026-11-22T13:10:00.000Z',
  },
  {
    _id: 'commentLike5',
    userId: 'user3',
    commentId: 'comment4',
    createdAt: '2026-11-21T15:10:00.000Z',
  },
];

export const follows = [
  {
    _id: 'follow1',
    followerId: 'user1',
    followingId: 'user2',
    createdAt: '2026-11-20T10:00:00.000Z',
  },
  {
    _id: 'follow2',
    followerId: 'user1',
    followingId: 'user3',
    createdAt: '2026-11-20T11:00:00.000Z',
  },
  {
    _id: 'follow3',
    followerId: 'user2',
    followingId: 'user1',
    createdAt: '2026-11-21T10:00:00.000Z',
  },
  {
    _id: 'follow4',
    followerId: 'user3',
    followingId: 'user1',
    createdAt: '2026-11-21T11:00:00.000Z',
  },
  {
    _id: 'follow5',
    followerId: 'user3',
    followingId: 'user2',
    createdAt: '2026-11-22T10:00:00.000Z',
  },
  {
    _id: 'follow6',
    followerId: 'user4',
    followingId: 'user2',
    createdAt: '2026-11-22T11:00:00.000Z',
  },
];

export const notifications = [
  {
    _id: 'notification1',
    recipientId: 'user1',
    senderId: 'user2',
    type: 'like',
    postId: 'post1',
    commentId: null,
    isRead: false,
    createdAt: '2026-12-01T17:30:00.000Z',
  },
  {
    _id: 'notification2',
    recipientId: 'user1',
    senderId: 'user3',
    type: 'comment',
    postId: 'post2',
    commentId: 'comment1',
    isRead: false,
    createdAt: '2026-12-01T16:30:00.000Z',
  },
  {
    _id: 'notification3',
    recipientId: 'user1',
    senderId: 'user4',
    type: 'follow',
    postId: null,
    commentId: null,
    isRead: true,
    createdAt: '2026-12-01T15:30:00.000Z',
  },
];

export const chats = [
  {
    _id: 'conversation1',
    participants: ['user1', 'user2'],
    createdAt: '2026-12-01T10:00:00',
    updatedAt: '2026-12-03T10:30:00',
  },
  {
    _id: 'conversation2',
    participants: ['user1', 'user3'],
    createdAt: '2026-12-02T14:00:00',
    updatedAt: '2026-12-02T15:45:00',
  },
];


export const messages = [
  {
    _id: 'message1',
    chatId: 'conversation1',
    senderId: 'user2',
    text: 'Hi! How are you?',
    createdAt: '2026-12-03T10:25:00',
    isRead: true,
  },
  {
    _id: 'message2',
    chatId: 'conversation1',
    senderId: 'user1',
    text: 'I am fine, thank you!',
    createdAt: '2026-12-03T10:27:00',
    isRead: true,
  },
  {
    _id: 'message3',
    chatId: 'conversation1',
    senderId: 'user2',
    text: 'Are you working on your project?',
    createdAt: '2026-12-03T10:30:00',
    isRead: false,
  },
  {
    _id: 'message4',
    chatId: 'conversation2',
    senderId: 'user3',
    text: 'Hello! How are you?',
    createdAt: '2026-12-02T15:45:00',
    isRead: false,
  },
];