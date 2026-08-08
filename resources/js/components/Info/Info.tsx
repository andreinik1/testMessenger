import React from 'react'
import styles from './Info.module.scss';
import { ChatType } from '@/types/chat';
import { Avatar } from '@/UI/Avatar/Avatar';
import { usePartner } from '@/hooks/getPartner';

interface InfoProps {
    currChat: ChatType;
}

export const Info = ({ currChat }: InfoProps) => {
    const partner = usePartner(currChat);

    return (
        <div className={styles.InfoWrapper}>
            <div className='mt-8'>
                <Avatar
                    width={100}
                    height={100}
                    isOnline={false}
                    avatar={currChat.is_group ? currChat.chat_avatar : partner?.avatar_url}
                />
            </div>
            <h4 className='text-xl font-medium mt-4' >
                {currChat.is_group ? currChat.name : partner?.name}
            </h4>
            <p>
                {currChat.is_group ? `${currChat.users.length} members` : `${partner?.is_online ? 'Currently online' : 'Currently offline'}`}
            </p>
        </div>
    )
}
