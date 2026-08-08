import React from 'react'
import styles from './MessageWrapper.module.scss'
import { useAuth } from '@/context/AuthContext';
import { Message } from '@/types/message';
import clsx from 'clsx';
import { Avatar } from '@/UI/Avatar/Avatar';
import { Users } from '@/api/users';

interface MessageWrapperType {
    message: Message,
    users: Users[],
    showSenderInfo: boolean,
    is_group: boolean,
}

export const MessageWrapper = ({ message, users, showSenderInfo, is_group }: MessageWrapperType) => {
    const { currentUser } = useAuth();

    const findCurrSender = (senderId: number) => {
        return users.find(sender => sender.id === senderId);
    };

    const isOutgoing = message.sender_id === currentUser?.id;
    const currSender = findCurrSender(message.sender_id);

    return (
        <div
            className={clsx(
                styles.messageWrapper,
                { [styles.myMessageWrapper]: isOutgoing },
            )}
            key={message.id}
        >
            {showSenderInfo ? (
                <>
                    {isOutgoing ? (
                        <></>
                    ) : (
                        <>
                            {is_group ? (
                                <Avatar
                                    width={45}
                                    height={45}
                                    avatar={currSender ? currSender.avatar_url : undefined}
                                    isOnline={false}
                                />
                            ) : (
                                <></>
                            )}
                        </>
                    )}
                </>
            ) : (
                <div className={styles.avatarPlaceholder} />
            )}


            <div>

                {showSenderInfo ? (
                    <>
                        {isOutgoing ? (
                            <></>
                        ) : (
                            <>
                                {is_group ? (
                                    <p className={styles.name}>{currSender?.name}</p>
                                ) : (
                                    <></>
                                )}
                            </>

                        )}
                    </>
                ) : (
                    <></>
                )}


                <div
                    className={
                        clsx(
                            styles.message,
                            { [styles.myMessage]: isOutgoing },
                            { [styles.notPrev]: !showSenderInfo }
                        )
                    }
                >
                    <div className={styles.text}>
                        {message.text}
                    </div>
                    <p className={styles.time}>
                        {new Date(message.created_at).toLocaleTimeString(undefined, {
                            hour: '2-digit',
                            minute: '2-digit',
                            hour12: false
                        })}
                    </p>
                </div>
            </div>
        </div>
    )
}
