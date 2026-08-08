import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import styles from './Chat.module.scss'
import { Message } from '@/types/message';
import { Users } from '@/types/users';
import { useAuth } from '@/context/AuthContext';
import { InputMessage } from '../InputMessage/InputMessage';
import { useGetMessages } from '@/hooks/useGetMessages';
import { ChatType } from '@/types/chat';
import { usePartner } from '@/hooks/getPartner';
import { MessageWrapper } from '../MessageWrapper/MessageWrapper';
import { groupMessagesByDate } from '@/utils/groupMessagesByDate';

interface ChatProps {
    users: Users[],
    currChat: ChatType,
}

export const Chat = ({ users, currChat }: ChatProps) => {
    const [currMessages, setCurrMessages] = useState<Message[] | undefined>(undefined);
    const messagesEndRef = useRef<HTMLDivElement | null>(null);
    const onlineCount = currChat?.users?.filter(u => u.is_online).length ?? 0;
    const totalCount = currChat?.users?.length ?? 0;
    const offlineCount = totalCount - onlineCount;
    const isInitialLoad = useRef(true);
    const { currentUser } = useAuth();
    const { allMessages } = useGetMessages(currChat.id);
    const partner = usePartner(currChat);

    useEffect(() => {
        if (allMessages) {
            setCurrMessages(allMessages);
        }
    }, [allMessages]);

    useEffect(() => {
        isInitialLoad.current = true;
    }, [currChat.id]);

    const scrollToBottom = (behavior: ScrollBehavior = 'smooth') => {
        messagesEndRef.current?.scrollIntoView({ behavior });
    };

    const findCurrSender = (senderId: number) => {
        return users.find(sender => sender.id === senderId);
    };

    const onSend = (message: Message) => {
        setCurrMessages(prev => prev ? [...prev, message] : [message]);

        setTimeout(() => {
            scrollToBottom('smooth');
        }, 50)
    };

    useLayoutEffect(() => {
        if (currMessages && isInitialLoad.current) {
            scrollToBottom('instant');
            isInitialLoad.current = false;
        }
    }, [currMessages]);

    const groupedMessages = useMemo(() => {
        if (!currMessages) return [];
        return groupMessagesByDate(currMessages);
    }, [currMessages])

    return (
        <div className={styles.chatWrapper}>
            <div className={styles.groupHeader}>
                {currChat.is_group ? (
                    <h4>{currChat.name}</h4>
                ) : (
                    <h4>{partner?.name}</h4>
                )}

                {currChat.is_group ? (
                    <p>{onlineCount} online, {offlineCount} offline</p>
                ) : (
                    <p>{partner?.is_online ? 'Online now' : 'Offline'}</p>
                )}
            </div>

            {currMessages ? (
                <div className={styles.messagesWrapper}>
                    <div className={styles.messagesScrollArea}>
                        <div style={{ marginTop: 'auto' }}>
                            {
                                groupedMessages.map(dateGroup => {

                                    return (
                                        <div className={styles.messages} key={dateGroup.dateKey}>

                                            <p className={styles.dateSeparation}>
                                                {dateGroup.dateLabel}
                                            </p>
                                            {dateGroup.messages.map(mess => {
                                                return (
                                                    <MessageWrapper
                                                        message={mess}
                                                        users={users}
                                                        showSenderInfo={mess.showSenderInfo}
                                                        is_group={currChat.is_group}
                                                    />
                                                )
                                            })}
                                        </div>
                                    )
                                })
                            }
                        </div>
                        <div ref={messagesEndRef} />
                    </div>
                </div>
            ) : (
                'Напишите свое первое сообщение'
            )
            }

            <InputMessage
                scrollToBottom={scrollToBottom}
                onSend={onSend}
                chatId={currChat.id}
            />
        </div >
    )
}
