import { useState } from 'react';
import styles from './ProfilePosts.module.css';
import PostModal from '../../../components/Post/PostModal';

function ProfilePosts({ posts }) {
  const [selectedPostId, setSelectedPostId] = useState(null);

  const openPost = (postId) => {
    setSelectedPostId(postId); // при нажатии Сохраняем ID выбранного поста
  };

  return (
    <div className="container">
      <div className={styles.posts}>
        {posts.map((post) => (
          <div
            key={post._id}
            className={styles.post}
            onClick={() => openPost(post._id)} // Пользователь нажимает на карточку
          >
            <img src={post.image} alt={post.description} />
          </div>
        ))}
      </div>

      {selectedPostId && ( // Условно отображаем модальное окно
        <PostModal
          postId={selectedPostId}     // postId — идентификатор публикации.
          initialPost={posts.find((post) => post._id === selectedPostId)}  // initialPost — сам объект публикации из моковых данных.
          onClose={() => setSelectedPostId(null)}
        /> // Передаём ID и функцию закрытия
      )}
    </div>
  );
}

export default ProfilePosts;
