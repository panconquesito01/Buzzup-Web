"use client";

import React, { useEffect, useState } from 'react';
import { db, rtdb, auth } from '@/lib/firebase';
import { doc, onSnapshot } from 'firebase/firestore';
import { ref, onValue, set, remove } from 'firebase/database';
import { UserProfile } from '@/lib/firestore';
import styles from '@/app/(main)/profile/profile.module.css';
import { onAuthStateChanged } from 'firebase/auth';
import EditProfileModal from './EditProfileModal';

interface Props {
    userId: string;
}

export default function ProfileView({ userId }: Props) {
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [stats, setStats] = useState({ followers: 0, following: 0 });
    const [isFollowing, setIsFollowing] = useState(false);
    const [currentUser, setCurrentUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [showEditModal, setShowEditModal] = useState(false);

    // 1. Auth & Initial Check
    useEffect(() => {
        const unsub = onAuthStateChanged(auth, (user) => {
            setCurrentUser(user);
        });
        return () => unsub();
    }, []);

    // 2. Real-time Profile Data (Firestore)
    useEffect(() => {
        if (!userId) return;
        setLoading(true);
        const docRef = doc(db, "usuarios", userId);
        const unsub = onSnapshot(docRef, (docSnap) => {
            if (docSnap.exists()) {
                setProfile(docSnap.data() as UserProfile);
            } else {
                setProfile(null);
            }
            setLoading(false);
        }, (err) => {
            console.error("Profile Error:", err);
            setLoading(false);
        });
        return () => unsub();
    }, [userId]);

    // 3. Real-time Stats & Follow Status (RTDB)
    useEffect(() => {
        if (!userId) return;

        // Stats listeners
        const followersRef = ref(rtdb, `seguidores/${userId}`);
        const followingRef = ref(rtdb, `following/${userId}`);

        const unsubFollowers = onValue(followersRef, (snap) => {
            setStats(prev => ({ ...prev, followers: snap.exists() ? Object.keys(snap.val()).length : 0 }));
            if (currentUser && snap.exists()) {
                const followers = snap.val();
                setIsFollowing(!!followers[currentUser.uid]);
            } else {
                setIsFollowing(false);
            }
        });

        const unsubFollowing = onValue(followingRef, (snap) => {
            setStats(prev => ({ ...prev, following: snap.exists() ? Object.keys(snap.val()).length : 0 }));
        });

        return () => {
            unsubFollowers();
            unsubFollowing();
        }
    }, [userId, currentUser]);

    // Follow Action
    const handleFollow = async () => {
        if (!currentUser || !userId) return;
        const myId = currentUser.uid;
        if (myId === userId) return;

        const followRef = ref(rtdb, `seguidores/${userId}/${myId}`);
        const myFollowingRef = ref(rtdb, `following/${myId}/${userId}`);

        if (isFollowing) {
            await remove(followRef);
            await remove(myFollowingRef);
            setIsFollowing(false);
        } else {
            await set(followRef, true);
            await set(myFollowingRef, true);
            setIsFollowing(true);
        }
    };

    if (loading) return <div className="card" style={{ padding: 40, textAlign: 'center' }}>Cargando perfil...</div>;
    if (!profile) return <div className="card" style={{ padding: 40, textAlign: 'center' }}>Usuario no encontrado.</div>;

    // UI Variables
    const name = profile.nombre ? `${profile.nombre} ${profile.apellido}` : "Usuario";
    const username = profile.nombreUsuario ? `@${profile.nombreUsuario}` : "@usuario";
    const bio = profile.descripcion || "Sin descripción.";
    const avatarUrl = profile.fotoPerfilUrl || "https://cdn-icons-png.flaticon.com/512/149/149071.png";
    const coverUrl = profile.fotoFondoUrl || "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=2070&auto=format&fit=crop";
    const isMe = currentUser?.uid === userId;

    return (
        <div className={styles.container}>
            {/* COVER */}
            <div className={styles.coverSection}>
                <div className={styles.coverImage} style={{ backgroundImage: `url(${coverUrl})` }}></div>
                <div className={styles.coverOverlay}></div>
            </div>

            {/* CARD */}
            <div className={styles.glassCard}>
                <div className={styles.profileHeader}>
                    <div className={styles.avatarWrapper}>
                        <div className={styles.avatar} style={{ backgroundImage: `url(${avatarUrl})` }}></div>
                        <div className={styles.statusIndicator}></div>
                    </div>

                    <div className={styles.identity}>
                        <h1 className={styles.name}>{name}</h1>
                        <span className={styles.handle}>{username}</span>
                        <p className={styles.bio}>{bio}</p>
                    </div>

                    <div className={styles.actions}>
                        {isMe ? (
                            <button
                                className="btn btn-ghost"
                                style={{ border: '1px solid var(--border-color)' }}
                                onClick={() => setShowEditModal(true)}
                            >
                                Editar Perfil
                            </button>
                        ) : (
                            <>
                                <button
                                    className={`btn ${isFollowing ? 'btn-ghost' : 'btn-primary'}`}
                                    onClick={handleFollow}
                                >
                                    {isFollowing ? 'Siguiendo' : 'Seguir'}
                                </button>
                                <button className="btn btn-ghost">Mensaje</button>
                            </>
                        )}
                    </div>
                </div>

                <div className={styles.statsRow}>
                    <div className={styles.statItem}>
                        <span className={styles.statValue}>{stats.followers}</span>
                        <span className={styles.statLabel}>Seguidores</span>
                    </div>
                    <div className={styles.statItem}>
                        <span className={styles.statValue}>{stats.following}</span>
                        <span className={styles.statLabel}>Siguiendo</span>
                    </div>
                    <div className={styles.statItem}>
                        <span className={styles.statValue}>0</span>
                        <span className={styles.statLabel}>Posts</span>
                    </div>
                </div>
            </div>

            {/* MODAL */}
            {showEditModal && profile && (
                <EditProfileModal
                    user={{ ...profile, uid: userId }}
                    onClose={() => setShowEditModal(false)}
                />
            )}

            {/* TABS & GRID */}
            <div className={styles.contentSection}>
                <div className={styles.tabs}>
                    <button className={`${styles.tab} ${styles.active}`}>Publicaciones</button>
                    <button className={styles.tab}>Media</button>
                </div>
                <div style={{ textAlign: 'center', padding: 40, opacity: 0.6 }}>
                    No hay publicaciones aún.
                </div>
            </div>
        </div>
    );
}
