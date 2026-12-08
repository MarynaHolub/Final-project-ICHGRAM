import styles from './Profile.module.css';

import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';

import { fetchUserById } from '../../redux/thunks/userThunks.js';
import { fetchPostsByUserId } from '../../redux/thunks/postThunks.js';

import ProfileHeader from '../../components/Profile/ProfileHeader';
import ProfilePosts from '../../components/Profile/ProfilePosts';

import { makeSelectUserPosts } from '../../redux/selectors/selectorsPost.js';
import { selectUserById } from '../../redux/slices/userSlice.js';

function Profile() {
  const { id } = useParams();
  const dispatch = useDispatch();

  // Получаем текущего пользователя
  const currentUser = useSelector((state) => state.auth.user);

  // Определяем ID профиля
  const profileId = id || currentUser?._id;

  // Получаем пользователя из Redux
  const user = useSelector((state) => selectUserById(state, profileId));

  const isLoading = useSelector(
    (state) => state.users.loadingByUserId[profileId],
  );

  const error = useSelector((state) => state.users.errorByUserId[profileId]);

  // Загружаем данные пользователя
  useEffect(() => {
    if (profileId && !user) {
      dispatch(fetchUserById(profileId));
    }
  }, [dispatch, profileId, user]);

  // Загружаем публикации пользователя
  useEffect(() => {
    if (profileId) {
      dispatch(fetchPostsByUserId(profileId));
    }
  }, [dispatch, profileId]);

  // Получаем публикации из Redux
  const selectUserPosts = useMemo(
    () => makeSelectUserPosts(profileId),
    [profileId],
  );

  const userPosts = useSelector(selectUserPosts);

  const postsLoading = useSelector(
    (state) => state.posts.userPostsLoading[profileId],
  );

  const postsError = useSelector(
    (state) => state.posts.userPostsError[profileId],
  );

  // Проверяем, свой ли это профиль
  const isOwner = currentUser?._id === profileId;

  if (isLoading) return <p>Loading...</p>;

  if (error) return <p>Failed to load user: {error}</p>;

  if (!user) return <p>User not found</p>;

  return (
    <div className={styles.profile}>
      {postsLoading && <p>Loading posts...</p>}

      {postsError && <p>Failed to load posts: {postsError}</p>}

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

// Определяем profileId — ID пользователя из URL или текущего авторизованного пользователя.
// Если пользователя нет в Redux, загружаем его через fetchUserById.
// Загружаем публикации через fetchPostsByUserId(profileId).
// makeSelectUserPosts(profileId) получает публикации из Redux.
// Передаём их в ProfilePosts

// import styles from './Profile.module.css';
// // import { users as mockUsers, posts as mockPosts } from '../../mock.js';
// import { useDispatch, useSelector } from 'react-redux';
// import { useEffect, useMemo } from 'react';
// import { fetchUserById } from '../../redux/thunks/userThunks.js';
// import ProfileHeader from '../../components/Profile/ProfileHeader';
// import ProfilePosts from '../../components/Profile/ProfilePosts';
// import { useParams } from 'react-router-dom';
// import { makeSelectUserPosts } from '../../redux/selectors/selectorsPost.js';
// import { selectUserById } from '../../redux/slices/userSlice.js';

// function Profile() {
//   const { id } = useParams();
//   const dispatch = useDispatch();
//   const isLoading = useSelector((state) => state.users.isLoading);

//   // Получаем текущего пользователя
//   const reduxCurrentUser = useSelector((state) => state.auth.user);
//   const currentUser = reduxCurrentUser;

//   // Определяем ID профиля
//   const profileId = id || currentUser?._id;

//     // Получаем пользователей из Redux
//   const user = useSelector((state) => selectUserById(state, profileId));

//   useEffect(() => {
//     if (profileId && !user) {
//       dispatch(fetchUserById(profileId));
//     }
//   }, [dispatch, profileId, user]);

//   // Получаем публикации из Redux
//   const selectUserPosts = useMemo(
//     () => makeSelectUserPosts(profileId),
//     [profileId],
//   );

//   const reduxUserPosts = useSelector(selectUserPosts);

//   // Выбираем источник публикаций
//   const userPosts = reduxUserPosts;

//   // Проверяем, свой ли это профиль
//   const isOwner = currentUser?._id === profileId;

//   if (isLoading && !user) return <p>Loading...</p>;
//   if (!user) return <p>User not found</p>;

//   return (
//     <div className={styles.profile}>
//       <ProfileHeader
//         user={user}
//         countPosts={userPosts.length}
//         isOwner={isOwner}
//       />

//       <ProfilePosts posts={userPosts} />
//     </div>
//   );
// }

// export default Profile;
