// import { useSelector } from 'react-redux';
// import { selectUserNotifications } from '../../redux/selectors/selectorsNotification';

// import styles from './Notifications.module.css';
// import NotificationItem from '../../components/NotificationItem';

// function Notifications() {
//   // Получаем уведомления текущего пользователя
//     const notifications = useSelector(selectUserNotifications);

//   return (
//     <div className={styles.notifications}>
//       <h2 className={styles.title}>Notifications</h2>
//       <p className={styles.text}>New</p>
//       <div className={styles.notificationList}>
//         {notifications.length > 0 ? (
//           notifications.map((notification) => (
//             <NotificationItem
//               key={notification._id}
//               notification={notification}
//             />
//           ))
//         ) : (
//           <p className={styles.empty}>No notifications yet</p>
//         )}
//       </div>
//     </div>
  
//   );
// }

// export default Notifications;
