"use client";

import React, { useState, useEffect } from 'react';
import { searchUsers, UserResult } from '@/lib/services/search';
// Need a debounce hook or simply use timeout
import Link from 'next/link';

export default function SearchPage() {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<UserResult[]>([]);
    const [loading, setLoading] = useState(false);

    // Debounce search
    useEffect(() => {
        const timer = setTimeout(async () => {
            if (query.length >= 2) {
                setLoading(true);
                const data = await searchUsers(query);
                setResults(data);
                setLoading(false);
            } else {
                setResults([]);
            }
        }, 500);

        return () => clearTimeout(timer);
    }, [query]);

    return (
        <div style={{ paddingBottom: '80px' }}>
            <h1 className="title-l" style={{ marginBottom: '20px' }}>Descubrir</h1>

            {/* Search Input */}
            <div style={{ position: 'relative', marginBottom: '30px' }}>
                <input
                    type="text"
                    className="input-base"
                    placeholder="Buscar personas..."
                    style={{ paddingLeft: '44px', height: '50px', fontSize: '16px' }}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
                <span style={{
                    position: 'absolute',
                    left: '14px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    fontSize: '20px',
                    color: 'var(--text-tertiary)'
                }}>🔍</span>
            </div>

            {/* Content Area */}
            {loading ? (
                <div style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>Buscando...</div>
            ) : results.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {results.map(user => (
                        <Link href={`/profile/${user.uid}`} key={user.uid} style={{ textDecoration: 'none' }}>
                            <div className="card" style={{
                                padding: '16px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '16px',
                                transition: 'transform 0.2s',
                                cursor: 'pointer'
                            }}>
                                <div style={{
                                    width: '50px', height: '50px',
                                    borderRadius: '50%',
                                    background: '#333',
                                    backgroundImage: user.fotoPerfilUrl ? `url(${user.fotoPerfilUrl})` : 'none',
                                    backgroundSize: 'cover'
                                }}></div>

                                <div style={{ flex: 1 }}>
                                    <div style={{ fontWeight: '600', color: 'var(--text-primary)' }}>{user.nombreUsuario}</div>
                                    <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{user.nombre} {user.apellido}</div>
                                </div>

                                <button className="btn-ghost" style={{ fontSize: '20px' }}>
                                    ➜
                                </button>
                            </div>
                        </Link>
                    ))}
                </div>
            ) : query.length > 1 ? (
                <div style={{ textAlign: 'center', color: 'var(--text-secondary)', marginTop: '40px' }}>
                    <div style={{ fontSize: '40px', marginBottom: '10px' }}>🤔</div>
                    No encontramos a nadie con ese nombre.
                </div>
            ) : (
                /* Empty State / Suggestions */
                <div>
                    <h3 className="title-m" style={{ marginBottom: '16px' }}>Categorías populares</h3>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                        {['Fotografía', 'Arte', 'Música', 'Gaming', 'Tecnología', 'Viajes'].map(tag => (
                            <div key={tag} style={{
                                padding: '8px 16px',
                                background: 'var(--bg-card)',
                                borderRadius: '20px',
                                border: '1px solid var(--border-color)',
                                color: 'var(--text-primary)',
                                fontWeight: '500',
                                fontSize: '14px'
                            }}>
                                #{tag}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
