import { getMessages } from "@/api/messages";
import { Message } from "@/types/message";
import { useEffect, useState } from "react";

export const useGetMessages = (chatId: number | null) => {
    const [currMessages, setCurrMessages] = useState<Message[]>([]);

    useEffect(() => {
        if (!chatId) return;
        getMessages(chatId)
            .then(data => setCurrMessages(data))
            .catch(err => console.error('Ошибка загрузки сообщений:', err));
    }, [chatId]);

    return { allMessages: currMessages };
};
