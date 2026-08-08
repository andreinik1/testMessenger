export const formatDateTable = (messageDate: Date): string => {
  const now = new Date();

  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const msgDate = new Date(messageDate.getFullYear(), messageDate.getMonth(), messageDate.getDate());

  const diffInTime = today.getTime() - msgDate.getTime();
  const diffInDays = Math.round(diffInTime / (1000 * 3600 * 24));

  if (diffInDays === 0) {
    return messageDate.toLocaleTimeString(undefined, {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
  }

  if (diffInDays === 1) {
    return 'Yesterday';
  }

  if (diffInDays > 1 && diffInDays < 7) {
    return messageDate.toLocaleDateString('en-US', { weekday: 'short' });
  }

  return messageDate
    .toLocaleDateString(undefined, {
      day: '2-digit',
      month: '2-digit',
      year: '2-digit',
    })
    .replaceAll('/', '.');
};
