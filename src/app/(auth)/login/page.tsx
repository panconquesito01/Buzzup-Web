"use client";

import React, { useState } from 'react';
import styles from './login.module.css';
import Link from 'next/link';
import { signInWithEmail } from '@/lib/auth';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const { user, error: authError } = await signInWithEmail(email, password);

            if (authError || !user) {
                throw new Error(authError || 'Credenciales inválidas');
            }

            router.push('/');
        } catch (err: any) {
            let msg = err.message || "Error desconocido";
            if (msg.includes("app-check")) {
                msg = "⚠️ Verificación fallida (App Check)";
            }
            setError(msg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.splitLayout}>
            {/* Left Side: Immersive Visuals */}
            <div className={styles.visualSide}>
                <div className={styles.brandOverlay}>
                    <img src="/logo_buzzup.jpeg" alt="BuzzUp" className={styles.brandLogo} />
                    <h1 className={styles.brandTitle}>Bienvenido al Futuro.</h1>
                    <p className={styles.brandText}>
                        BuzzUp es la plataforma donde tus historias cobran vida con un diseño vibrante.
                    </p>
                </div>
                {/* Abstract Decorative Elements */}
                <div className={styles.orb1}></div>
                <div className={styles.orb2}></div>
            </div>

            {/* Right Side: Form */}
            <div className={styles.formSide}>
                <div className={styles.formContent}>
                    <div className={styles.mobileHeader}>
                        <img src="/logo_buzzup.jpeg" alt="Logo" width={50} style={{ borderRadius: 12 }} />
                    </div>

                    <h2 className={styles.title}>Inicia Sesión</h2>
                    <p className={styles.subtitle}>Continúa explorando tu mundo.</p>

                    <form onSubmit={handleLogin} className={styles.form}>
                        {error && <div className={styles.errorBanner}>{error}</div>}

                        <div className={styles.inputGroup}>
                            <label>Correo Electrónico</label>
                            <input
                                type="email"
                                className="input-base"
                                placeholder="nombre@ejemplo.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className={styles.inputGroup}>
                            <label>Contraseña</label>
                            <input
                                type="password"
                                className="input-base"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                            <Link href="/recover" className={styles.forgotLink}>
                                ¿Olvidaste tu contraseña?
                            </Link>
                        </div>

                        <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
                            {loading ? 'Entrando...' : 'Entrar en BuzzUp'}
                        </button>
                    </form>

                    <div className={styles.footer}>
                        ¿Nuevo aquí? <Link href="/register" className={styles.linkAccent}>Crea una cuenta gratis</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
