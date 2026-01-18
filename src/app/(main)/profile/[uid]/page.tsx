"use client";

import React from 'react';
import ProfileView from '@/components/features/ProfileView';

export default function DynamicProfilePage({ params }: { params: { uid: string } }) {
    // The params are properly passed by Next.js
    return <ProfileView userId={params.uid} />;
}
