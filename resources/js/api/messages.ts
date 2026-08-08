import { api } from './http';

export const getMessages = async (chatId: number) => {
    const { data } = await api.get(`/chats/${chatId}/messages`);
    return data;
};

export const sendMessage = async (chatId: number, text: string) => {
    const { data } = await api.post(`/chats/${chatId}/messages`, { text });
    return data;
};
