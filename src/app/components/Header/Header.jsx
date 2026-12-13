'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Header.module.css';

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  // Скрываем шапку на странице самого видеозвонка, чтобы не занимала место на экране
  if (pathname === '/video') {
    return null;
  }

  const navLinks = [
    { href: '/', label: 'Главная' },
    { href: '/check', label: 'Проверка связи' },
    { href: '/about', label: 'О проекте' },
  ];

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo} onClick={() => setMenuOpen(false)}>
          <span className={styles.logoBadge}>V</span>
          <span>VibeRoom</span>
        </Link>

        <nav className={styles.nav}>
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.link} ${pathname === item.href ? styles.activeLink : ''}`}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/video" className={styles.ctaBtn}>
            Начать звонок
          </Link>
        </nav>

        <button
          type="button"
          className={styles.burger}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Открыть меню"
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {menuOpen && (
        <div className={styles.mobileMenu}>
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.link} ${pathname === item.href ? styles.activeLink : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/video"
            className={styles.mobileCta}
            onClick={() => setMenuOpen(false)}
          >
            Начать звонок
          </Link>
        </div>
      )}
    </header>
  );
}