"use client";

import { useState, useEffect } from 'react';
import styles from './HeroSlideshow.module.css';

const images = [
  {
    url: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&q=80&w=700",
    alt: "Professional CCTV Installation",
    label: "CCTV Surveillance"
  },
  {
    url: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=700",
    alt: "Network Cabling & Maintenance",
    label: "Network Cabling"
  },
  {
    url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=700",
    alt: "Starlink & Satellite Internet Setup",
    label: "Starlink Setup"
  },
  {
    url: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&q=80&w=700",
    alt: "Computer Hardware Repairs",
    label: "Computer Repairs"
  },
  {
    url: "https://images.unsplash.com/photo-1606868306217-dbf5046868d2?auto=format&fit=crop&q=80&w=700",
    alt: "Router & Switch Configuration",
    label: "Router Configuration"
  }
];

export default function HeroSlideshow() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={styles.slideshowContainer}>
      <div className={styles.frame}>
        {images.map((img, idx) => (
          <div
            key={idx}
            className={`${styles.slide} ${idx === activeIndex ? styles.active : ''}`}
            style={{ backgroundImage: `url(${img.url})` }}
            role="img"
            aria-label={img.alt}
          />
        ))}
        <div className={styles.overlay} />
        <span className={styles.label}>{images[activeIndex].label}</span>
      </div>
      <div className={styles.indicators}>
        {images.map((_, idx) => (
          <button
            key={idx}
            className={`${styles.dot} ${idx === activeIndex ? styles.dotActive : ''}`}
            onClick={() => setActiveIndex(idx)}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
