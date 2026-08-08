import { api } from "./http";

export interface Users {
    id: number;
    name: string;
    email?: string;
    avatar_url: string;
    is_online: boolean;
}

export const getUsers = async (): Promise<Users[]> => {
    const { data } = await api.get('/users');
    return data;
};
