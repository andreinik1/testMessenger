import React, { useEffect, useState } from 'react'
import { getChats, createDirectChat } from '@/api/chats';
import styles from './Inbox.module.scss';
import { Avatar } from '@/UI/Avatar/Avatar';
import { Users } from '@/types/users';
import clsx from 'clsx';
import { useGetMessages } from '@/hooks/useGetMessages';
import { Message } from '@/types/message';
import { ChatType } from '@/types/chat';
import { formatDateTable } from '@/utils/formatDateTable';

interface InboxType {
    openChat: (chat: ChatType, mappedUser: Users | null) => void;
    currChat: ChatType | null;
    users: Users[];
}

export const Inbox = ({ openChat, currChat, users }: InboxType) => {
    const [chats, setChats] = useState<ChatType[]>([]);
    const [currMessages, setCurrMessages] = useState<Message[]>();
    const { allMessages } = useGetMessages(currChat?.id ?? null);

    useEffect(() => {
        if (allMessages) {
            setCurrMessages(allMessages);
        }
    }, [allMessages]);

    useEffect(() => {
        getChats()
            .then(data => setChats(data))
            .catch(err => console.error('Ошибка загрузки чатов:', err));
    }, []);

    return (
        <div className={styles.inbox}>
            <div className={styles.chatList}>
                {chats.map(chat => {
                    let mappedUser: Users | null = null;

                    if (!chat.is_group) {
                        mappedUser = users.find(user => user.id === chat.users[1].id) ?? null;
                    }

                    return (
                        <div
                            className={clsx(styles.chatWrapper, {
                                [styles.active]: currChat?.id === chat.id
                            })}
                            key={chat.id}
                            onClick={
                                () => openChat(chat, mappedUser)
                            }
                        >
                            <Avatar
                                width={62.3}
                                height={50}
                                avatar={
                                    mappedUser?.avatar_url ??
                                    chat.chat_avatar
                                }
                                isOnline={mappedUser ? mappedUser.is_online : null}
                            />
                            <div className={styles.content}>
                                <span className={styles.nameSpace}>
                                    <h3 className={styles.name}>
                                        {mappedUser ? mappedUser.name : chat.name}
                                    </h3>
                                    <p className={styles.time}>
                                        {
                                            chat.latest_message &&
                                            formatDateTable(
                                                new Date(chat.latest_message.created_at)
                                            )
                                        }
                                    </p>
                                </span>
                                {chat.latest_message ? (
                                    <p className={styles.text}>
                                        {chat.latest_message.text}
                                    </p>
                                ) : (
                                    'Сообщений нету'
                                )}
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
