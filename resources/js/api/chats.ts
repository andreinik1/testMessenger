import { Message } from "@/types/message";
import { api } from "./http";
import { ChatType } from "@/types/chat";

export const getChats = async (): Promise<ChatType[]> => {
    const { data } = await api.get('/chats');
    return data;
};

export const createDirectChat = async (recipientId: number): Promise<ChatType> => {
    const { data } = await api.post('/chats/direct', { recipient_id: recipientId });
    return data;
};
