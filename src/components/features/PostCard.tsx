"use client";

import React from 'react';
import styles from './postcard.module.css';
import { Post } from '@/lib/firestore';

export default function PostCard({ post }: { post: Post }) {
    return (
        <div className={styles.card}>
            <div className={styles.header}>
                <div className={styles.avatar}></div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span className={styles.username}>{post.authorName}</span>
                    <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Hace un momento</span>
                </div>
                <span style={{ marginLeft: 'auto', fontSize: '20px' }}>...</span>
            </div>

            <div className={styles.content}>
                {post.imageUrl ? (
                    <div className={styles.imagePlaceholder}>
                        Post Image
                    </div>
                ) : (
                    <div className={styles.textOnly}>
                        {post.caption}
                    </div>
                )}
            </div>

            <div className={styles.actions}>
                <span className={styles.actionIcon}>❤️</span>
                <span className={styles.actionIcon}>💬</span>
                <span className={styles.actionIcon}>✈️</span>
                <span style={{ marginLeft: 'auto' }} className={styles.actionIcon}>🔖</span>
            </div>

            <div className={styles.captionSection}>
                <span className={styles.likes}>{post.likes} Me gusta</span>
                {post.imageUrl && <p className={styles.caption}>
                    <span style={{ fontWeight: 'bold', marginRight: '5px' }}>{post.authorName}</span>
                    {post.caption}
                </p>}
            </div>
        </div>
    );
}
