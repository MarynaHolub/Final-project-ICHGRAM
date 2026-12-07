import { useEffect, useMemo, useState } from 'react';
// import { useSelector } from 'react-redux';
import ImageUpload from '../../components/ImageUpload';
import styles from './EditProfile.module.css';
import { useDispatch, useSelector } from 'react-redux';
import { fileToDataUrl } from '../../utils/fileToDataUrl.js';
import { useNavigate } from 'react-router-dom';
import defaultAvatar from '../../assets/icons/default-icon.svg';
import { fetchUpdateUser } from '../../redux/thunks/userThunks.js';

function EditProfile() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const reduxUser = useSelector((state) => state.auth.user);

  // Определяем текущего пользователя
  const user = reduxUser;

  const [avatar, setAvatar] = useState(null);

  const [username, setUsername] = useState(user?.username || '');
  const [website, setWebsite] = useState(user?.website || '');
  const [bio, setBio] = useState(user?.bio || '');

  const handleAvatarSelect = (file) => {
    setAvatar(file);
  };

  const avatarPreview = useMemo(() => {
    if (!avatar) return user?.avatar || defaultAvatar;

    return URL.createObjectURL(avatar);
  }, [avatar, user?.avatar]);

  useEffect(() => {
    return () => {
      if (avatarPreview && avatar) {
        URL.revokeObjectURL(avatarPreview);
      }
    };
  }, [avatarPreview, avatar]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const userData = {
        username,
        website,
        bio,
        avatar: avatar ? await fileToDataUrl(avatar) : user.avatar,
      };

      await dispatch(
        fetchUpdateUser({
          userId: user._id,
          userData,
        }),
      ).unwrap();   // позволяет получить ошибку, если сервер отклонил запрос

      navigate(-1);
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  if (!user) return <p>Loading...</p>;

  return (
    <div className="container">
      <div className={styles.editProfile}>
        <p className={styles.title}>Edit profile</p>

        <div className={styles.content}>
          <img
            src={avatarPreview}
            alt="avatar"
            className={styles.iconProfile}
          />
          <div>
            {/* <p className={styles.text}>{user.username}</p>
            <p className={styles.bio}>{user.bio}</p> */}
            <p className={styles.text}>{username}</p>
            <p className={styles.bio}>{bio}</p>
          </div>

          <div className={styles.photo}>
            <ImageUpload type="avatar" onImageSelect={handleAvatarSelect} />
          </div>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <p className={styles.text}>Username</p>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className={styles.input}
          />

          <p className={styles.text}>Website</p>
          <input
            type="text"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            className={`${styles.input} ${styles.inputColor}`}
          />

          <p className={styles.text}>About</p>
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            maxLength={150}
            rows={3}
            className={styles.textArea}
          />

          <button type="submit" className={styles.btn}>
            Save
          </button>
        </form>
      </div>
    </div>
  );
}

export default EditProfile;
