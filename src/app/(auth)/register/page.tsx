"use client";

import React, { useState } from 'react';
import styles from './register.module.css';
import { useRouter } from 'next/navigation';
import { signUpWithEmail } from '@/lib/auth';
import { createUserProfile } from '@/lib/firestore';
import Link from 'next/link';

export default function RegisterPage() {
    const router = useRouter();
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        if (loading) return;
        setLoading(true);
        setError('');

        try {
            // 1. Auth Creation
            const { user, error: authError } = await signUpWithEmail(email, password, `${firstName} ${lastName}`);

            if (authError || !user) throw new Error(authError || 'Falló el registro');

            // 2. Profile Creation (Standard Buzzup Schema)
            const uid = user.uid;
            const usernameGenerated = email.split('@')[0] + Math.floor(Math.random() * 1000);

            const { success, error: dbError } = await createUserProfile({
                userid: uid,
                nombre: firstName,
                apellido: lastName,
                correo: user.email || email,
                descripcion: "¡Nuevo en BuzzUp!",
                nombreUsuario: usernameGenerated,
                fotoPerfilUrl: "",
                fotoPerfilCompletaUrl: "",
                fotoFondoUrl: "",
                fechaNacimiento: "",
                telefono: "",
                pais: "",
                emisorid: "emisor_" + uid,
                receptorid: "receptor_" + uid,
                guardarInformacion: true
            });

            if (!success) throw new Error(dbError || 'Falló al guardar perfil');

            router.push('/');

        } catch (err: any) {
            setError(err.message || "Error al registrarse");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.splitLayout}>
            {/* Left Visuals */}
            <div className={styles.visualSide}>
                <div className={styles.brandOverlay}>
                    <img src="/logo_buzzup.jpeg" alt="BuzzUp" className={styles.brandLogo} />
                    <h1 className={styles.brandTitle}>Únete a la Revolución.</h1>
                    <p className={styles.brandText}>
                        Crea tu espacio único. Comparte sin límites. Conecta de verdad.
                    </p>
                </div>
                <div className={styles.orb1}></div>
                <div className={styles.orb3}></div>
            </div>

            {/* Right Form */}
            <div className={styles.formSide}>
                <div className={styles.formContent}>
                    <div className={styles.mobileHeader}>
                        <img src="/logo_buzzup.jpeg" alt="Logo" width={50} style={{ borderRadius: 12 }} />
                    </div>

                    <h2 className={styles.title}>Crear Cuenta</h2>
                    <p className={styles.subtitle}>Empieza tu aventura hoy mismo.</p>

                    <form onSubmit={handleRegister} className={styles.form}>
                        {error && <div className={styles.errorBanner}>{error}</div>}

                        <div className={styles.row}>
                            <div className={styles.inputGroup}>
                                <label>Nombre</label>
                                <input type="text" className="input-base" value={firstName} onChange={e => setFirstName(e.target.value)} required />
                            </div>
                            <div className={styles.inputGroup}>
                                <label>Apellido</label>
                                <input type="text" className="input-base" value={lastName} onChange={e => setLastName(e.target.value)} required />
                            </div>
                        </div>

                        <div className={styles.inputGroup}>
                            <label>Correo Electrónico</label>
                            <input type="email" className="input-base" value={email} onChange={e => setEmail(e.target.value)} required />
                        </div>

                        <div className={styles.inputGroup}>
                            <label>Contraseña</label>
                            <input type="password" className="input-base" value={password} onChange={e => setPassword(e.target.value)} required minLength={6} />
                        </div>

                        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '10px' }} disabled={loading}>
                            {loading ? 'Creando...' : 'Registrarse Gratis'}
                        </button>
                    </form>

                    <div className={styles.footer}>
                        ¿Ya tienes cuenta? <Link href="/login" className={styles.linkAccent}>Inicia Sesión</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
