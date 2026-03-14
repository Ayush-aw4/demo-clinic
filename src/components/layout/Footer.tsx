import React from 'react';
import Link from 'next/link';
import styles from './Footer.module.css';

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <h3 className={styles.logoText}>Lumina Dental</h3>
            <p className={styles.description}>
              Experience weightless, pain-free dentistry with our state-of-the-art technology and expert care team.
            </p>
          </div>
          <div className={styles.links}>
            <h4>Clinic</h4>
            <Link href="/about">About Us</Link>
            <Link href="/services">Services</Link>
            <Link href="/specialists">Our Doctors</Link>
          </div>
          <div className={styles.links}>
            <h4>Legal</h4>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
          </div>
          <div className={styles.contact}>
            <h4>Contact</h4>
            <p>123 Gravity Wave Blvd</p>
            <p>Neo San Francisco, CA 94105</p>
            <p className={styles.phone}>+1 (800) 555-0199</p>
          </div>
        </div>
        <div className={styles.bottom}>
          <p>&copy; {new Date().getFullYear()} Lumina Dental Clinic. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
