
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
    followers: ['user2', 'user3', 'user4'],
    following: ['user2', 'user3'],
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
    followers: ['user1', 'user3'],
    following: ['user1'],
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
    followers: ['user1', 'user2'],
    following: ['user1', 'user2'],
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
    followers: ['user1'],
    following: ['user2'],
  },
];

export const posts = [
  {
    _id: 'post1',
    userId: 'user1',
    image: 'https://picsum.photos/id/1011/800/800',

    description: 'Каждый маленький шаг приближает к большой цели.',
    likes: ['user2', 'user3'],
    createdAt: '2026-11-20T10:00:00.000Z',
  },
  {
    _id: 'post2',
    userId: 'user1',
    image: 'https://picsum.photos/id/1015/800/800',

    description: 'Вдохновение можно найти повсюду.',
    likes: ['user2'],
    createdAt: '2026-11-22T12:30:00.000Z',
  },
  {
    _id: 'post3',
    userId: 'user2',
    image: 'https://picsum.photos/id/1025/800/800',
  
    description: 'Meet my little friend 🐶',
    likes: ['user1', 'user3'],
    createdAt: '2026-11-21T14:00:00.000Z',
  },
  {
    _id: 'post4',
    userId: 'user3',
    image: 'https://picsum.photos/id/1035/800/800',

    description: 'New places, new experiences.',
    likes: ['user1', 'user2', 'user4'],
    createdAt: '2026-11-23T09:15:00.000Z',
  },
  {
    _id: 'post5',
    userId: 'user4',
    image: 'https://picsum.photos/id/1040/800/800',

    description: 'Enjoying the little things.',
    likes: ['user1'],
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
    postId: 'post2',
    userId: 'user2',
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

