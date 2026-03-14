import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.container}>
      {/* Decorative background gradients */}
      <div className={`${styles.blob} ${styles.blob1}`} />
      <div className={`${styles.blob} ${styles.blob2}`} />
      <div className={`${styles.blob} ${styles.blob3}`} />

      <section className={styles.hero}>
        <div className={styles.heroLeft}>
          <div className={styles.badge}>
            <span className={styles.dot}></span> Next Generation Dental Care
          </div>
          <h1 className={styles.title}>
            Experience <span className={styles.highlight}>Weightless</span><br />
            Dentistry
          </h1>
          <p className={styles.subtitle}>
            Step into the future of oral care. A pain-free, anxiety-free experience
            designed around your comfort with our state-of-the-art anti-gravity chairs.
          </p>
          <div className={styles.ctaGroup}>
            <Link href="/booking" tabIndex={-1}>
              <Button variant="primary" className={styles.mainCta}>
                Book Appointment
              </Button>
            </Link>
            <Link href="/services" tabIndex={-1}>
              <Button variant="ghost">Our Services</Button>
            </Link>
          </div>
          
          <div className={styles.stats}>
            <div className={styles.statItem}>
              <h3>10k+</h3>
              <p>Happy Patients</p>
            </div>
            <div className={styles.divider}></div>
            <div className={styles.statItem}>
              <h3>4.9/5</h3>
              <p>Average Rating</p>
            </div>
            <div className={styles.divider}></div>
            <div className={styles.statItem}>
              <h3>15+</h3>
              <p>Expert Doctors</p>
            </div>
          </div>
        </div>
        
        <div className={styles.heroRight}>
          <div className={styles.imageWrapper}>
            {/* Abstract 3D Tooth Representation using CSS and SVG */}
            <div className={styles.floatingTooth}>
              <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className={styles.toothSvg}>
                <defs>
                  <linearGradient id="toothGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="50%" stopColor="#e0f2f1" />
                    <stop offset="100%" stopColor="#a8e6cf" />
                  </linearGradient>
                  <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="15" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>
                <path 
                  d="M60 40 C 60 20, 90 10, 100 20 C 110 10, 140 20, 140 40 
                     C 140 70, 130 90, 140 120 C 145 135, 140 160, 125 160 
                     C 110 160, 105 130, 100 120 C 95 130, 90 160, 75 160 
                     C 60 160, 55 135, 60 120 C 70 90, 60 70, 60 40 Z" 
                  fill="url(#toothGradient)" 
                  filter="url(#glow)"
                  className={styles.toothShape}
                />
              </svg>
            </div>
            <Card className={styles.floatingCard1} animateFloat>
              <div className={styles.cardHeader}>
                <div className={styles.iconBox}>✨</div>
                <div>
                  <h4>Pain-Free Guarantee</h4>
                  <p>Advanced laser tech</p>
                </div>
              </div>
            </Card>
            <Card className={styles.floatingCard2}>
              <div className={styles.cardHeader}>
                <div className={styles.iconBox}>📅</div>
                <div>
                  <h4>Zero Wait Time</h4>
                  <p>Smart booking system</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
