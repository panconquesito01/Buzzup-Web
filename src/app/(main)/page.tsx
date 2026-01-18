"use client";

import React, { useEffect, useState } from 'react';
import PostCard from '@/components/features/PostCard';
import { fetchPosts, Post } from '@/lib/firestore';
import Link from 'next/link';

export default function HomeFeed() {
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function load() {
            const data = await fetchPosts();
            setPosts(data);
            setLoading(false);
        }
        load();
    }, []);

    return (
        <div>
            {/* Header (Mobile Only) */}
            <div style={{
                marginBottom: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
            }} className="mobile-header-only">
                <h1 className="title-l">BuzzUp</h1>
                <button className="btn-ghost">💬</button>
            </div>
            <style jsx>{`
                .mobile-header-only { display: flex; }
                @media(min-width:1024px) { .mobile-header-only { display: none; } }
            `}</style>



            {/* Feed */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                {loading ? (
                    <div className="card" style={{ textAlign: 'center' }}>
                        <p className="text-body">Cargando tu mundo...</p>
                    </div>
                ) : posts.length === 0 ? (
                    <div className="card" style={{ textAlign: 'center', padding: '60px 20px' }}>
                        <div style={{ fontSize: '48px', marginBottom: '20px' }}>✨</div>
                        <h2 className="title-l" style={{ marginBottom: '10px' }}>Bienvenido a BuzzUp</h2>
                        <p className="text-body" style={{ marginBottom: '24px' }}>El feed está tranquilo. Empieza a seguir a creadores.</p>
                        <Link href="/search">
                            <button className="btn btn-primary">Explorar</button>
                        </Link>
                    </div>
                ) : (
                    posts.map((post) => (
                        <PostCard key={post.id} post={post} />
                    ))
                )}
            </div>
        </div>
    );
}
