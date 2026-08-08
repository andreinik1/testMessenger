import { Chat } from '@/components/Chat/Chat';
import { Inbox } from '@/components/Inbox/Inbox';
import React, { useEffect, useState } from 'react';
import styles from './Messenger.module.scss';
import { Users } from '@/types/users';
import { AuthProvider } from '@/context/AuthContext';
import { getUsers } from '@/api/users';
import { Info } from '@/components/Info/Info';
import { ChatType } from '@/types/chat';

export default function Messenger() {
    const [currChat, setCurrChat] = useState<ChatType | null>(null);
    const [currPartner, setCurrPartner] = useState<Users | null>(null);
    const [users, setUsers] = useState<Users[]>([]);

    useEffect(() => {
        getUsers()
            .then(data => {
                setUsers(data);
            })
            .catch(err => console.error('Ошибка загрузки пользователей:', err));
    }, []);

    const openChat = (chat: ChatType, currUser: Users | null) => {
        setCurrChat(chat);
        setCurrPartner(currUser ?? null);
    };

    return (
        <AuthProvider>
            <div className={styles.messWrapper}>
                <Inbox users={users} openChat={openChat} currChat={currChat} />
                {currChat !== null ? (
                    <>
                        <Chat users={users} currChat={currChat} />
                        <Info currChat={currChat} />
                    </>
                ) : (
                    <p className={styles.selectChat}>Select a chat to send message</p>
                )}
            </div>
        </AuthProvider>
    );
}
