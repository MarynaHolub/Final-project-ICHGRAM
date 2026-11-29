import styles from './Profile.module.css';
import { users, posts } from '../../mock.js';

import ProfileHeader from '../../components/Profile/ProfileHeader';
import ProfilePosts from '../../components/Profile/ProfilePosts';

import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useMemo } from 'react';
import { makeSelectUserPosts } from '../../redux/selectors/selectorsPost.js';

// const user = users[0];
// const userPosts = posts.filter(post => post.userId === user._id)

// Пока Backend не подключён
const USE_MOCK_DATA = true;

// Имитация авторизованного пользователя
const mockCurrentUser = users[0];

function Profile() {
  const { userId } = useParams();
  const reduxCurrentUser = useSelector((state) => state.auth.user);

  // Определяем текущего пользователя
  // const currentUser = USE_MOCK_DATA ? mockCurrentUser : reduxCurrentUser;
  // Если в Redux уже есть пользователь, берём его.
  // Иначе используем моковые данные.
  const currentUser = reduxCurrentUser || mockCurrentUser;

  // Определяем ID профиля
  const profileId = userId || currentUser?._id;

  // Получаем публикации из Redux
  const selectUserPosts = useMemo(
    () => makeSelectUserPosts(profileId),
    [profileId],
  );

  const reduxUserPosts = useSelector(selectUserPosts);

  /////// Пока используем моковые данные

  // Получаем пользователя, чей профиль открываем
  // const user = USE_MOCK_DATA
  //   ? profileId === currentUser?._id
  //     ? currentUser
  //     : users.find((user) => user._id === profileId)
  //   : null;

  const user = users[1];

  // const mockUserPosts = posts.filter((post) => post.userId === profileId);
  const mockUserPosts = posts.filter((post) => post.userId === user._id);

  // Выбираем источник данных
  const userPosts = USE_MOCK_DATA ? mockUserPosts : reduxUserPosts;

  if (!user) return <p>User not found</p>;

  const isOwner = currentUser?._id === user?._id;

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
