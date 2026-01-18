"use client";

import React, { useState } from 'react';
import styles from './reels.module.css';

const MOCK_REELS = [
    { id: 1, videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', user: '@creative_joe', caption: 'Big Buck Bunny es un clásico! 🐰 #animation' },
    { id: 2, videoUrl: 'https://www.w3schools.com/html/movie.mp4', user: '@nature_lover', caption: 'Oso polar en su hábitat 🐻‍❄️ #wildlife' },
];

export default function ReelsPage() {
    const [activeIndex, setActiveIndex] = useState(0);

    const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
        // Logic to detect which video is in view would go here for auto-play
    };

    const activeReel = MOCK_REELS[activeIndex];

    return (
        <div className={styles.reelsContainer}>
            {/* VIDEO FEED (Scrollable) */}
            <div className={styles.feedColumn} onScroll={handleScroll}>
                {MOCK_REELS.map((reel, index) => (
                    <div key={reel.id} className={styles.reelWrapper}>
                        {/* Video Layer */}
                        <div className={styles.videoPlayer}>
                            <video
                                src={reel.videoUrl}
                                loop
                                autoPlay={index === activeIndex} // Mock logic
                                muted
                                className={styles.videoElement}
                            />
                        </div>

                        {/* Overlay Controls (Mobile Style) - Hidden on desktop mostly */}
                        <div className={styles.overlay}>
                            <div className={styles.userInfo}>
                                <h3>{reel.user}</h3>
                                <p>{reel.caption}</p>
                            </div>
                        </div>

                        {/* Side Actions (Like/Comment) */}
                        <div className={styles.actionsBar}>
                            <div className={styles.actionBtn}>❤️ <span className={styles.count}>12K</span></div>
                            <div className={styles.actionBtn}>💬 <span className={styles.count}>340</span></div>
                            <div className={styles.actionBtn}>✈️</div>
                        </div>
                    </div>
                ))}
            </div>

            {/* DESKTOP SIDEBAR (Static for current reel) */}
            <div className={styles.desktopSidebar}>
                {/* This mimics TikTok/Reels web view where comments/info are on the right */}
                {activeReel && (
                    <div className={styles.sidebarContent}>
                        <div className={styles.sidebarHeader}>
                            <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#333' }}></div>
                            <div>
                                <h4 style={{ margin: 0 }}>{activeReel.user}</h4>
                                <span className="text-small">Siguiendo</span>
                            </div>
                        </div>

                        <div className={styles.captionBox}>
                            {activeReel.caption}
                        </div>

                        <div className={styles.commentsSection}>
                            <h5 className="text-small" style={{ fontWeight: 700, marginBottom: 16 }}>COMENTARIOS (340)</h5>
                            <div className={styles.comment}>
                                <span style={{ fontWeight: 600 }}>fan_number1</span> Increíble animación! 🔥
                            </div>
                            <div className={styles.comment}>
                                <span style={{ fontWeight: 600 }}>cinematography</span> Los colores son wow.
                            </div>
                        </div>

                        <div className={styles.inputArea}>
                            <input type="text" className="input-base" placeholder="Añadir un comentario..." />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
