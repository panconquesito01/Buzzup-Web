"use client";

import React, { useEffect, useState } from 'react';
import { auth } from '@/lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import ProfileView from '@/components/features/ProfileView';
import { useRouter } from 'next/navigation';

export default function CurrentUserProfilePage() {
    const router = useRouter();
    const [currentUid, setCurrentUid] = useState<string | null>(null);

    useEffect(() => {
        const unsub = onAuthStateChanged(auth, (user) => {
            if (user) {
                setCurrentUid(user.uid);
            } else {
                router.push('/login');
            }
        });
        return () => unsub();
    }, [router]);

    if (!currentUid) return <div style={{ height: '100vh' }}></div>;

    return <ProfileView userId={currentUid} />;
}
