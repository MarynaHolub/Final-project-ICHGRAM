export const getTimeAgo = (createdAt) => {
  const now = new Date();
  const date = new Date(createdAt);

  const diff = now - date;

  const minutes = Math.floor(diff / (1000 * 60));
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const weeks = Math.floor(days / 7);
  const months =
    (now.getFullYear() - date.getFullYear()) * 12 +
    (now.getMonth() - date.getMonth());

  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes} min`;
  if (hours < 24) return `${hours} h`;
  if (days < 7) return `${days} day`;
  if (weeks < 4) return `${weeks} wek`;
  if (months < 12) return `${months} mo`;

  return `${Math.floor(months / 12)} y`;
};
