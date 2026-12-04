import styles from './Profile.module.css';

import { users as mockUsers, posts as mockPosts } from '../../mock.js';

import ProfileHeader from '../../components/Profile/ProfileHeader';
import ProfilePosts from '../../components/Profile/ProfilePosts';

import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useMemo } from 'react';

import { makeSelectUserPosts } from '../../redux/selectors/selectorsPost.js';

// Пока Backend не подключён
const USE_MOCK_DATA = true;

// Имитация авторизованного пользователя
const mockCurrentUser = mockUsers[0];

function Profile() {
  const { id } = useParams();

  // Получаем текущего пользователя
  const reduxCurrentUser = useSelector((state) => state.auth.user);
  const currentUser = reduxCurrentUser || mockCurrentUser;

  // Получаем пользователей из Redux или mock
  const reduxUsers = useSelector((state) => state.users.users);
  const users = USE_MOCK_DATA ? mockUsers : reduxUsers;

  // Определяем ID профиля
  const profileId = id || currentUser?._id;

  // Находим пользователя, чей профиль открываем
  const user = users.find((user) => user._id === profileId);

  // Получаем публикации из Redux
  const selectUserPosts = useMemo(
    () => makeSelectUserPosts(profileId),
    [profileId],
  );

  const reduxUserPosts = useSelector(selectUserPosts);

  // Получаем публикации из mock
  const mockUserPosts = mockPosts.filter((post) => post.userId === profileId);

  // Выбираем источник публикаций
  const userPosts = USE_MOCK_DATA ? mockUserPosts : reduxUserPosts;

  // Проверяем, свой ли это профиль
  const isOwner = currentUser?._id === profileId;

  if (!user) return <p>User not found</p>;

  return (
    <div className={styles.profile}>
      <ProfileHeader
        user={user}
        countPosts={userPosts.length}
        isOwner={isOwner}
      />

      <ProfilePosts posts={userPosts} />
    </div>
  );
}

export default Profile;
