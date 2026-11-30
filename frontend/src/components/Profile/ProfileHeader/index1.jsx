import { useDispatch, useSelector } from 'react-redux';
import { NavLink } from 'react-router-dom';

import {
  followUser,
  unfollowUser,
} from '../../../redux/thunks/followThunks.js';

import {
  selectFollowersCount,
  selectFollowingCount,
  selectIsFollowing,
} from '../../../redux/selectors/selectorsFollow.js';

import styles from './ProfileHeader.module.css';

function ProfileHeader({ user, countPosts, isOwner = true }) {
  const dispatch = useDispatch();

  // ID текущего авторизованного пользователя из Redux
  const currentUserId = useSelector((state) => state.auth.user._id);

  // Получаем статистику профиля через селекторы
  const followersCount = useSelector((state) =>
    selectFollowersCount(state, user._id),
  );

  const followingCount = useSelector((state) =>
    selectFollowingCount(state, user._id),
  );

  // Проверяем, подписан ли текущий пользователь на этот профиль
  const isFollowing = useSelector((state) =>
    selectIsFollowing(state, currentUserId, user._id),
  );

  const actionLoading = useSelector((state) => state.follows.actionLoading);

  // Обрабатываем Follow / Unfollow
  const handleFollow = () => {
    if (isFollowing) {
      dispatch(unfollowUser(user._id));
    } else {
      dispatch(followUser(user._id));
    }
  };

  return (
    <div className="container">
      <div className={styles.profile}>
        <img src={user.avatar} alt="avatar" className={styles.avatar} />

        <div className={styles.content}>
          <div className={styles.headers}>
            <p className={styles.username}>{user.username}</p>

            {isOwner ? (
              <NavLink to="/profile/edit" className={styles.editOrMessageBtn}>
                Edit profile
              </NavLink>
            ) : (
              <div>
                <button
                  type="button"
                  className={styles.followBtn}
                  onClick={handleFollow}
                  disabled={actionLoading}
                >
                  {isFollowing ? 'Unfollow' : 'Follow'}
                </button>

                <NavLink to="/messages" className={styles.editOrMessageBtn}>
                  Message
                </NavLink>
              </div>
            )}
          </div>

          <div className={styles.counts}>
            <p>
              <span className={styles.count}>{countPosts}</span> posts
            </p>

            <p>
              <span className={styles.count}>{followersCount}</span> followers
            </p>

            <p>
              <span className={styles.count}>{followingCount}</span> following
            </p>
          </div>

          <div className={styles.description}>
            <p className={styles.bio}>{user.bio}</p>

            {user.website && (
              <a
                href={user.website}
                target="_blank"
                rel="noreferrer"
                className={styles.link}
              >
                {user.website}
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfileHeader;