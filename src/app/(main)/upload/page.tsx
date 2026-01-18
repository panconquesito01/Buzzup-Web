"use client";

import React, { useState, useRef } from 'react';
import styles from './upload.module.css';
import { useRouter } from 'next/navigation';
// In a real app we'd import Firebase Storage logic here
// import { uploadFile } from '@/lib/storage'; 

export default function UploadPage() {
    const router = useRouter();
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [file, setFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [caption, setCaption] = useState('');
    const [type, setType] = useState<'post' | 'reel'>('post');
    const [loading, setLoading] = useState(false);
    const [dragActive, setDragActive] = useState(false);

    const handleFile = (selectedFile: File) => {
        if (selectedFile && selectedFile.type.startsWith('image/')) {
            setFile(selectedFile);
            setPreviewUrl(URL.createObjectURL(selectedFile));
        } else {
            alert("Por ahora solo imágenes para Posts.");
        }
    };

    const onDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFile(e.dataTransfer.files[0]);
        }
    };

    const handleUpload = async () => {
        if (!file) return;
        setLoading(true);
        // Simulate Upload
        await new Promise(r => setTimeout(r, 2000));
        setLoading(false);
        router.push('/');
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 className="title-l">Crear Nueva Publicación</h1>
                <p className="text-body">Comparte tus momentos con el mundo</p>
            </div>

            <div className={styles.uploadGrid}>
                {/* LEFT: DROP ZONE */}
                <div
                    className={`${styles.dropZone} ${dragActive ? styles.active : ''}`}
                    onDragEnter={() => setDragActive(true)}
                    onDragLeave={() => setDragActive(false)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={onDrop}
                    onClick={() => fileInputRef.current?.click()}
                >
                    {previewUrl ? (
                        <>
                            <img src={previewUrl} className={styles.previewImage} alt="Preview" />
                            <button
                                className="btn-ghost"
                                style={{ position: 'absolute', top: 10, right: 10, background: 'rgba(0,0,0,0.5)', color: 'white', borderRadius: '50%', width: '32px', height: '32px' }}
                                onClick={(e) => { e.stopPropagation(); setFile(null); setPreviewUrl(null); }}
                            >
                                ✕
                            </button>
                        </>
                    ) : (
                        <>
                            <div className={styles.iconLarge}>☁️</div>
                            <h3 className="title-m">Arrastra tus fotos aquí</h3>
                            <p className="text-small" style={{ marginTop: 8 }}>o haz clic para explorar</p>
                            <div className="text-small" style={{ marginTop: 24, color: 'var(--text-tertiary)' }}>
                                Soporta JPG, PNG (Max 10MB)
                            </div>
                        </>
                    )}
                    <input
                        type="file"
                        hidden
                        ref={fileInputRef}
                        onChange={(e) => e.target.files && handleFile(e.target.files[0])}
                    />
                </div>

                {/* RIGHT: DETAILS FORM */}
                <div className={styles.formSide}>
                    <div className={styles.tabs}>
                        <div className={`${styles.tab} ${type === 'post' ? styles.active : ''}`} onClick={() => setType('post')}>Post</div>
                        <div className={`${styles.tab} ${type === 'reel' ? styles.active : ''}`} onClick={() => setType('reel')}>Reel</div>
                    </div>

                    <div>
                        <label className="text-small" style={{ fontWeight: 600, display: 'block', marginBottom: 8 }}>DESCRIPCIÓN</label>
                        <textarea
                            className={styles.captionArea}
                            placeholder="Escribe algo interesante..."
                            value={caption}
                            onChange={e => setCaption(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="text-small" style={{ fontWeight: 600, display: 'block', marginBottom: 8 }}>UBICACIÓN</label>
                        <input type="text" className="input-base" placeholder="Añadir ubicación" />
                    </div>

                    <div style={{ marginTop: 'auto' }}>
                        <button
                            className="btn btn-primary"
                            style={{ width: '100%' }}
                            onClick={handleUpload}
                            disabled={!file || loading}
                        >
                            {loading ? 'Subiendo...' : 'Publicar Ahora'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
