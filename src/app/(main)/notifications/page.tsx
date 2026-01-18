"use client";

import React, { useEffect, useState } from 'react';
import { listenToNotifications, Notification } from '@/lib/services/notifications';
import { auth } from '@/lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import Link from 'next/link';
import { getUserProfile } from '@/lib/firestore'; // To hydrate sender info if missing

export default function NotificationsPage() {
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [loading, setLoading] = useState(true);
    const [userId, setUserId] = useState<string | null>(null);

    useEffect(() => {
        const unsubAuth = onAuthStateChanged(auth, (user) => {
            if (user) {
                setUserId(user.uid);
            } else {
                setLoading(false);
            }
        });
        return () => unsubAuth();
    }, []);

    useEffect(() => {
        if (!userId) return;

        // Start listener
        const unsub = listenToNotifications(userId, async (rawNotifs) => {
            // Hydrate sender info if stored notification doesn't have it (optional optimization)
            // For now assuming basic info or fetching it could be expensive.
            // Let's rely on what's in the doc, OR fetch sender profile for each.
            // Fetching profiles for 50 items might be heavy, but let's do it for "Vibrant" quality.

            const hydrated = await Promise.all(rawNotifs.map(async (n) => {
                if (!n.senderName) {
                    const profile = await getUserProfile(n.senderId);
                    return {
                        ...n,
                        senderName: profile?.nombreUsuario || "Usuario",
                        senderPhotoUrl: profile?.fotoPerfilUrl || ""
                    };
                }
                return n;
            }));

            setNotifications(hydrated);
            setLoading(false);
        });

        return () => unsub();
    }, [userId]);

    if (!userId) return <div style={{ padding: 20 }}>Inicia sesión para ver notificaciones.</div>;

    return (
        <div style={{ maxWidth: '600px', margin: '0 auto', paddingBottom: '80px' }}>
            <h1 className="title-l" style={{ marginBottom: '24px' }}>Notificaciones</h1>

            {loading ? (
                <div style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>Cargando...</div>
            ) : notifications.length === 0 ? (
                <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
                    <div style={{ fontSize: '40px', marginBottom: '16px' }}>🔔</div>
                    <p className="text-body">No tienes notificaciones nuevas.</p>
                </div>
            ) : (
                <div className="card" style={{ overflow: 'hidden' }}>
                    {notifications.map((n) => (
                        <div key={n.id} style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '16px',
                            padding: '16px',
                            borderBottom: '1px solid var(--border-color)',
                            backgroundColor: n.read ? 'transparent' : 'rgba(108, 93, 211, 0.05)' // Highlight unread
                        }}>
                            {/* Avatar */}
                            <div style={{
                                width: 48, height: 48,
                                borderRadius: '16px',
                                background: '#eee',
                                backgroundImage: `url(${n.senderPhotoUrl || 'https://cdn-icons-png.flaticon.com/512/149/149071.png'})`,
                                backgroundSize: 'cover'
                            }}></div>

                            {/* Content */}
                            <div style={{ flex: 1 }}>
                                <span style={{ fontWeight: 600 }}>{n.senderName} </span>
                                {n.type === 'follow' && "ha comenzado a seguirte."}
                                {n.type === 'like' && "le gustó tu publicación."}
                                {n.type === 'comment' && "comentó: ..."}

                                <div className="text-small" style={{ marginTop: '4px', opacity: 0.6 }}>
                                    Hace un momento
                                </div>
                            </div>

                            {/* Action */}
                            {n.type === 'follow' ? (
                                <Link href={`/profile/${n.senderId}`}>
                                    <button className="btn btn-primary" style={{ padding: '6px 16px', fontSize: '13px' }}>Ver</button>
                                </Link>
                            ) : (
                                <div style={{ width: 40, height: 40, background: '#eee', borderRadius: 8 }}>
                                    {/* Thumbnail of liked post could go here */}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
