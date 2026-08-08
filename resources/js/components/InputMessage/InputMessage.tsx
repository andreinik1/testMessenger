import React, { useRef, useState } from 'react';
import styles from './InputMessage.module.scss';
import { Message } from '@/types/message';
import { useAuth } from '@/context/AuthContext';
import { sendMessage } from '@/api/messages';

interface InputMessageProps {
    onSend: (message: Message) => void;
    chatId: number;
    scrollToBottom: () => void;
}

export const InputMessage = ({ onSend, chatId, scrollToBottom }: InputMessageProps) => {
    const [currMessage, setCurrMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const { currentUser } = useAuth();

    const inputRef = useRef<HTMLInputElement | null>(null);

    const handleSend = async () => {
        const text = currMessage.trim();
        if (!text || loading || !currentUser) return;

        try {
            setLoading(true);

            const createdMessage = await sendMessage(chatId, text);

            onSend(createdMessage);
            setCurrMessage('');
            scrollToBottom();
        } catch (error) {
            console.error('Ошибка при отправке сообщения:', error);
        } finally {
            setLoading(false);

            requestAnimationFrame(() => {
                inputRef.current?.focus();
            });
        }
    };

    return (
        <div className={styles.InputWrapper}>
            <input
                type="text"
                ref={inputRef}
                value={currMessage}
                disabled={loading}
                onChange={(e) => setCurrMessage(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSend();
                    }
                }}
                placeholder="Write message..."
            />
            <button
                disabled={!currMessage.trim() || loading}
                onClick={handleSend}
                onMouseDown={(e) => e.preventDefault()}
            >
                {loading ? '...' : 'Send'}
            </button>
        </div>
    );
};
