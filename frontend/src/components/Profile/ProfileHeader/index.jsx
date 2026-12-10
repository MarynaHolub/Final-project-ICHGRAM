import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { NavLink } from 'react-router-dom';

import defaultAvatar from '../../../assets/icons/default-icon.svg';

import {
  fetchFollowers,
  fetchFollowing,
  fetchFollowStatus,
  followUser,
  unfollowUser,
} from '../../../redux/thunks/followThunks.js';

import {
  selectFollowersByUserId,
  selectFollowingByUserId,
  selectFollowStatus,
  selectFollowActionLoading,
} from '../../../redux/selectors/selectorsFollow.js';

import styles from './ProfileHeader.module.css';
import { useNavigate } from 'react-router-dom';

function ProfileHeader({ user, countPosts, isOwner = true }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleMessage = () => {
    navigate('/messages', {
      state: {
        recipientId: user._id,
      },
    });
  };

  // ID текущего авторизованного пользователя
  const currentUserId = useSelector((state) => state.auth.user?._id);

  // Получаем подписчиков профиля
  const followers = useSelector((state) =>
    selectFollowersByUserId(state, user._id),
  );

  // Получаем подписки профиля
  const following = useSelector((state) =>
    selectFollowingByUserId(state, user._id),
  );

  // Проверяем, подписан ли текущий пользователь на этот профиль
  const isFollowing = useSelector((state) =>
    selectFollowStatus(state, user._id),
  );

  // Состояние выполнения Follow/Unfollow
  const actionLoading = useSelector((state) =>
  selectFollowActionLoading(state, user._id),
);

  // Загружаем подписчиков, подписки и статус с backend
  useEffect(() => {
    if (!user?._id) return;

    dispatch(fetchFollowers(user._id));
    dispatch(fetchFollowing(user._id));

    if (currentUserId && !isOwner) {
      dispatch(fetchFollowStatus(user._id));
    }
  }, [dispatch, user?._id, currentUserId, isOwner]);

  // Подписаться или отписаться
  const handleFollow = async () => {
    try {
      if (isFollowing) {
        await dispatch(unfollowUser(user._id)).unwrap();
      } else {
        await dispatch(followUser(user._id)).unwrap();
      }

      // Обновляем количество подписчиков профиля
      dispatch(fetchFollowers(user._id));
    } catch (error) {
      console.error('Follow action failed:', error);
    }
  };

  if (!user) return null;

  return (
    <div className="container">
      <div className={styles.profile}>
        <img
          src={user.avatar || defaultAvatar}
          alt="avatar"
          className={styles.avatar}
        />

        <div className={styles.content}>
          <div className={styles.headers}>
            <p className={styles.username}>{user.username}</p>

            {isOwner ? (
              <NavLink to="/profile/edit" className={styles.editOrMessageBtn}>
                Edit profile
              </NavLink>
            ) : (
              <div className={styles.buttons}>
                <button
                  type="button"
                  className={styles.followBtn}
                  onClick={handleFollow}
                  disabled={actionLoading}
                >
                  {isFollowing ? 'Unfollow' : 'Follow'}
                </button>

                {/* <NavLink
                  to="/messages"
                  className={styles.editOrMessageBtn}
                >
                  Message
                </NavLink> */}
                <button
                  type="button"
                  className={styles.editOrMessageBtn}
                  onClick={handleMessage}
                >
                  Message
                </button>
                
              </div>
            )}
          </div>

          <div className={styles.counts}>
            <p>
              <span className={styles.count}>{countPosts}</span> posts
            </p>

            <p>
              <span className={styles.count}>{followers.length}</span> followers
            </p>

            <p>
              <span className={styles.count}>{following.length}</span> following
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
