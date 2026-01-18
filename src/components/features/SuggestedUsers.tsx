"use client";

import React, { useEffect, useState } from 'react';
import { rtdb } from '@/lib/firebase';
import { ref, query, limitToFirst, get } from 'firebase/database';
import Link from 'next/link';

interface SimpleUser {
    uid: string;
    nombreUsuario: string;
    fotoPerfilUrl: string;
}

export default function SuggestedUsers() {
    const [users, setUsers] = useState<SimpleUser[]>([]);

    useEffect(() => {
        async function fetchSuggestions() {
            try {
                // Fetch first 5 users as suggestions
                // In production, use a more smart algorithm or randomized offset
                const usersRef = ref(rtdb, 'usuarios');
                const q = query(usersRef, limitToFirst(5));
                const snapshot = await get(q);

                if (snapshot.exists()) {
                    const loaded: SimpleUser[] = [];
                    snapshot.forEach((child) => {
                        const val = child.val();
                        loaded.push({
                            uid: child.key as string,
                            nombreUsuario: val.nombreUsuario || 'Usuario',
                            fotoPerfilUrl: val.fotoPerfilUrl || ''
                        });
                    });
                    setUsers(loaded);
                }
            } catch (error) {
                console.error("Error loading suggestions", error);
            }
        }
        fetchSuggestions();
    }, []);

    if (users.length === 0) return null;

    return (
        <div className="card" style={{ position: 'sticky', top: '20px' }}>
            <h3 className="title-m" style={{ marginBottom: '16px' }}>A quién seguir</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {users.map(u => (
                    <div key={u.uid} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{
                            width: '40px', height: '40px',
                            borderRadius: '12px',
                            background: '#1a1a1a',
                            backgroundImage: u.fotoPerfilUrl ? `url(${u.fotoPerfilUrl})` : 'none',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center'
                        }}></div>

                        <div style={{ flex: 1, overflow: 'hidden' }}>
                            <div style={{ fontWeight: '600', fontSize: '14px', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                                {u.nombreUsuario}
                            </div>
                            <div className="text-small">Sugerencia</div>
                        </div>

                        <Link href={`/profile/${u.uid}`}>
                            <button className="btn-primary" style={{ padding: '6px 12px', fontSize: '12px', minWidth: 'auto', height: '32px' }}>
                                Ver
                            </button>
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}
