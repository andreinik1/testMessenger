export interface Message {
    id: number | string;
    chat_id: number;
    sender_id: number;
    text: string;
    isRead?: boolean;
    created_at: string;
}
