import React from 'react'
import styles from './Avatar.module.scss'
import clsx from 'clsx'

type AvatarProps = {
    avatar?: string,
    isOnline?: boolean | null,
    width: number,
    height: number,
}

export const Avatar = ({ avatar, isOnline, width, height }: AvatarProps) => {
    return (
        <div className={styles.avatarWrapper}>
            <img
                style={{
                    width: `${width}px`,
                    height: `${height}px`,
                }}
                src={avatar
                    ? avatar
                    : 'https://zefirka.club/uploads/posts/2023-01/1673278339_3-zefirka-club-p-serii-chelovek-na-avu-4.png'
                }
                alt='avatar'
                className={styles.avatar}
            />
            {isOnline != null && isOnline
                ? <div className={styles.statusOnline}></div>
                : ''
            }
        </div >
    )
}
