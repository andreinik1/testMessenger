import { Message } from "@/types/message";

interface GroupedMessage extends Message {
  showSenderInfo: boolean; // Бизнес-флаг для UI
}

interface MessageGroup {
  dateKey: string;
  dateLabel: string;
  messages: GroupedMessage[];
}

export const groupMessagesByDate = (messages: Message[]): MessageGroup[] => {
  const groups: { [key: string]: MessageGroup } = {};

  messages.forEach((message) => {
    const dateObj = new Date(message.created_at);
    const dateKey = dateObj.toISOString().split('T')[0];

    if (!groups[dateKey]) {
      groups[dateKey] = {
        dateKey,
        dateLabel: dateObj.toLocaleDateString('en-US', { month: 'long', day: 'numeric' }),
        messages: []
      };
    }

    groups[dateKey].messages.push({ ...message, showSenderInfo: false });
  });

  Object.values(groups).forEach((group) => {
    group.messages.forEach((msg, index) => {
      if (index === 0) {
        msg.showSenderInfo = true;
      } else {
        const prevMsg = group.messages[index - 1];
        msg.showSenderInfo = msg.sender_id !== prevMsg.sender_id;
      }
    });
  });

  return Object.values(groups);
};
