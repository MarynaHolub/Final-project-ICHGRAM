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