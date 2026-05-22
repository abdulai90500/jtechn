"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShieldCheck, Menu } from 'lucide-react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Training', path: '/training' },
    { name: 'Why Choose Us', path: '/why-choose-us' },
  ];

  return (
    <header className={styles.header}>
      <div className={`container ${styles.nav}`}>
        <Link href="/" className={styles.logo}>
          <img src="/logo.png" alt="JTECH HUB Logo" className={styles.logoImage} />
          JTECH <span className="text-gradient">HUB</span>
        </Link>
        
        <nav className={styles.navLinks}>
          {links.map((link) => (
            <Link 
              key={link.path} 
              href={link.path}
              className={`${styles.link} ${pathname === link.path ? styles.active : ''}`}
            >
              {link.name}
            </Link>
          ))}
          <Link href="/contact" className={styles.contactBtn}>
            Get in Touch
          </Link>
        </nav>

        <button className={styles.mobileMenuBtn}>
          <Menu />
        </button>
      </div>
    </header>
  );
}
