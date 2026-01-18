"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './navbar.module.css';
import { useTheme } from '@/components/providers/ThemeProvider';

export default function Navbar() {
    const { theme } = useTheme();
    const pathname = usePathname();
    const isActive = (path: string) => pathname === path;

    // Logic: User requested: Dark Mode -> logo_dark.png. Light Mode -> logo_light.png
    const textLogoSrc = theme === 'dark' ? '/logo_dark.png' : '/logo_light.png';

    return (
        <nav className={styles.navContainer}>
            {/* Brand - Desktop Only */}
            <div className="desktop-only" style={{ marginBottom: '40px', width: '90%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                {/* Text Logo Only */}
                <img
                    src={textLogoSrc}
                    alt="BuzzUp"
                    style={{ height: '80px', width: 'auto', objectFit: 'contain' }}
                />
            </div>

            <Link href="/" className={`${styles.navItem} ${isActive('/') ? styles.active : ''}`}>
                <span className={styles.icon}>{isActive('/') ? '🏠' : '🏚️'}</span>
                <span className={styles.navLabel}>Inicio</span>
            </Link>

            <Link href="/search" className={`${styles.navItem} ${isActive('/search') ? styles.active : ''}`}>
                <span className={styles.icon}>🔍</span>
                <span className={styles.navLabel}>Buscar</span>
            </Link>

            <Link href="/upload" className={`${styles.navItem}`}>
                <div className={styles.uploadBtn}>+</div>
                <span className={styles.navLabel}>Crear</span>
            </Link>

            <Link href="/reels" className={`${styles.navItem} ${isActive('/reels') ? styles.active : ''}`}>
                <span className={styles.icon}>🎥</span>
                <span className={styles.navLabel}>Reels</span>
            </Link>

            <Link href="/notifications" className={`${styles.navItem} ${isActive('/notifications') ? styles.active : ''}`}>
                <span className={styles.icon}>{isActive('/notifications') ? '❤️' : '🤍'}</span>
                <span className={styles.navLabel}>Notificaciones</span>
            </Link>

            <Link href="/profile" className={`${styles.navItem} ${isActive('/profile') ? styles.active : ''}`}>
                <div
                    className={styles.profileIcon}
                    style={{ backgroundImage: 'url(https://cdn-icons-png.flaticon.com/512/149/149071.png)' }}
                ></div>
                <span className={styles.navLabel}>Perfil</span>
            </Link>

            {/* Theme Toggle */}
            <ThemeToggleItem />
        </nav>
    );
}

function ThemeToggleItem() {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            onClick={toggleTheme}
            className={styles.navItem}
            style={{ marginTop: 'auto', border: 'none', background: 'transparent', cursor: 'pointer' }}
        >
            <span className={styles.icon}>{theme === 'dark' ? '☀️' : '🌙'}</span>
            <span className={styles.navLabel}>{theme === 'dark' ? 'Modo Claro' : 'Modo Oscuro'}</span>
        </button>
    );
}
