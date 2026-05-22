import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brand}>
            <h3><ShieldCheck className="text-gradient" /> JTECH SOLUTION HUB</h3>
            <p className={styles.tagline}>
              Your Trusted Networking & Security Solution Partner in Sierra Leone.
            </p>
          </div>
          
          <div className={styles.links}>
            <h4>Quick Links</h4>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          
          <div className={styles.links}>
            <h4>Our Services</h4>
            <ul>
              <li><Link href="/services">CCTV Solutions</Link></li>
              <li><Link href="/services">Networking</Link></li>
              <li><Link href="/services">Starlink Setup</Link></li>
              <li><Link href="/services">Computer Repairs</Link></li>
            </ul>
          </div>
        </div>
        
        <div className={styles.bottom}>
          <p>© 2026 JTECH SOLUTION HUB. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
