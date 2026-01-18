"use client";

import React, { useState, useRef } from 'react';
import { updateUserProfile } from '@/lib/services/profile';

interface Props {
    user: any; // Current user profile data
    onClose: () => void;
}

export default function EditProfileModal({ user, onClose }: Props) {
    const [name, setName] = useState(user.nombre || "");
    const [bio, setBio] = useState(user.descripcion || "");
    const [avatarFile, setAvatarFile] = useState<File | null>(null);
    const [coverFile, setCoverFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);

    const [previewAvatar, setPreviewAvatar] = useState(user.fotoPerfilUrl);
    const [previewCover, setPreviewCover] = useState(user.fotoFondoUrl);

    const avatarInput = useRef<HTMLInputElement>(null);
    const coverInput = useRef<HTMLInputElement>(null);

    const handleSave = async () => {
        setLoading(true);
        try {
            await updateUserProfile(user.uid || user.userid, {
                nombre: name,
                bio: bio,
                photoFile: avatarFile || undefined,
                coverFile: coverFile || undefined
            });
            onClose(); // Close on success (Realtime listener will update UI)
        } catch (error) {
            console.error("Failed to update profile", error);
            alert("Error al actualizar perfil");
        }
        setLoading(false);
    };

    const handleFile = (e: React.ChangeEvent<HTMLInputElement>, type: 'avatar' | 'cover') => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const url = URL.createObjectURL(file);
            if (type === 'avatar') {
                setAvatarFile(file);
                setPreviewAvatar(url);
            } else {
                setCoverFile(file);
                setPreviewCover(url);
            }
        }
    };

    return (
        <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(0,0,0,0.7)', zIndex: 2000,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            backdropFilter: 'blur(5px)'
        }}>
            <div className="card" style={{ width: '500px', maxWidth: '90%', padding: '0', overflow: 'hidden', animation: 'fadeIn 0.3s' }}>
                <div style={{ padding: '20px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h3 className="title-m">Editar Perfil</h3>
                    <button onClick={onClose} className="btn-ghost" style={{ fontSize: '20px' }}>✕</button>
                </div>

                <div style={{ padding: '20px', maxHeight: '70vh', overflowY: 'auto' }}>
                    {/* COVER PREVIEW */}
                    <div
                        style={{ height: '150px', borderRadius: '12px', background: '#333', backgroundImage: `url(${previewCover})`, backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative', cursor: 'pointer', marginBottom: '40px' }}
                        onClick={() => coverInput.current?.click()}
                    >
                        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 600 }}>
                            📷 Cambiar Portada
                        </div>
                        <input type="file" hidden ref={coverInput} onChange={e => handleFile(e, 'cover')} accept="image/*" />

                        {/* AVATAR PREVIEW (Overlapping) */}
                        <div
                            style={{
                                width: '100px', height: '100px', borderRadius: '30px',
                                border: '4px solid var(--bg-card)',
                                position: 'absolute', bottom: '-30px', left: '20px',
                                backgroundImage: `url(${previewAvatar})`, backgroundSize: 'cover',
                                cursor: 'pointer'
                            }}
                            onClick={(e) => { e.stopPropagation(); avatarInput.current?.click(); }}
                        >
                            <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.3)', borderRadius: '26px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '20px' }}>
                                ✏️
                            </div>
                            <input type="file" hidden ref={avatarInput} onChange={e => handleFile(e, 'avatar')} accept="image/*" />
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <div>
                            <label className="text-small" style={{ fontWeight: 600, display: 'block', marginBottom: '8px' }}>Nombre</label>
                            <input
                                className="input-base"
                                value={name}
                                onChange={e => setName(e.target.value)}
                                placeholder="Tu nombre"
                            />
                        </div>

                        <div>
                            <label className="text-small" style={{ fontWeight: 600, display: 'block', marginBottom: '8px' }}>Biografía</label>
                            <textarea
                                className="input-base"
                                value={bio}
                                onChange={e => setBio(e.target.value)}
                                placeholder="Cuéntanos sobre ti..."
                                style={{ minHeight: '100px', resize: 'vertical' }}
                            />
                        </div>
                    </div>
                </div>

                <div style={{ padding: '20px', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                    <button className="btn btn-ghost" onClick={onClose}>Cancelar</button>
                    <button className="btn btn-primary" onClick={handleSave} disabled={loading}>
                        {loading ? 'Guardando...' : 'Guardar Cambios'}
                    </button>
                </div>
            </div>

            <style jsx global>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: scale(0.95); }
                    to { opacity: 1; transform: scale(1); }
                }
            `}</style>
        </div>
    );
}
