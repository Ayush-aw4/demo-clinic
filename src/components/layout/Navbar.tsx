'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '../ui/Button';
import styles from './Navbar.module.css';

export const Navbar = () => {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoIcon}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C8 2 8 6 8 6C8 10 10.5 12 10.5 15C10.5 15 10.5 18 10 20C11.5 21 12 22 12 22C12 22 12.5 21 14 20C13.5 18 13.5 15 13.5 15C13.5 12 16 10 16 6C16 6 16 2 12 2Z" 
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
          <span className={styles.logoText}>Lumina Dental</span>
        </Link>
        <nav className={styles.nav}>
          <Link href="/" className={pathname === '/' ? styles.active : ''}>Home</Link>
          <Link href="/booking" className={pathname === '/booking' ? styles.active : ''}>Appointments</Link>
        </nav>
        <div className={styles.actions}>
          <Link href="/login" tabIndex={-1}>
            <Button variant="glass">Login</Button>
          </Link>
          <Link href="/booking" tabIndex={-1}>
            <Button variant="primary">Book Now</Button>
          </Link>
        </div>
      </div>
    </header>
  );
};
