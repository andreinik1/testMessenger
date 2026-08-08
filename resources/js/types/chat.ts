import { Message } from "./message";

export interface ChatType {
    id: number;
    is_group: boolean;
    name: string;
    users: Array<{ id: number; name: string; avatar_url: string; is_online: boolean }>;
    messages?: Array<{ id: number; text: string; created_at: string }>;
    latest_message?: Message;
    chat_avatar?: string;
}

