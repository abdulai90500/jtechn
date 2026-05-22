import type { Metadata } from 'next';
import { Target, Users, Globe } from 'lucide-react';
import styles from './about.module.css';

export const metadata: Metadata = {
  title: 'About Us – JTECH SOLUTION HUB',
  description: 'Learn about JTECH SOLUTION HUB, a professional technology service provider in Sierra Leone specializing in networking, CCTV, Starlink, and computer solutions.',
};

export default function AboutPage() {
  const commitments = [
    "Maintenance of old and new Ethernet cables",
    "Network troubleshooting",
    "CCTV camera installation",
    "Wireless network setup",
    "Internet connectivity solutions",
    "Computer support and maintenance"
  ];

  const specializations = [
    { icon: <Globe size={32} />, title: "Networking Systems", desc: "Installation and maintenance of complete networking infrastructure for homes, schools, and businesses." },
    { icon: <Target size={32} />, title: "CCTV Surveillance", desc: "End-to-end surveillance solutions allowing remote monitoring from anywhere in the world." },
    { icon: <Users size={32} />, title: "Community Focus", desc: "Dedicated to empowering Sierra Leoneans with reliable, affordable technology access." }
  ];

  return (
    <>
      <section className={styles.hero}>
        <div className="container text-center">
          <h1 className="animate-fade-up">About <span className="text-gradient">JTECH SOLUTION HUB</span></h1>
          <p className={`${styles.heroText} animate-fade-up delay-100`}>
            A professional technology service provider dedicated to delivering networking, CCTV, Starlink, and computer solutions across Sierra Leone.
          </p>
        </div>
      </section>

      <section className={`${styles.mission} section`}>
        <div className="container">
          <div className={styles.missionGrid}>
            <div className={styles.missionText}>
              <h2>Our <span className="text-gradient">Mission</span></h2>
              <p>
                JTECH SOLUTION HUB is a professional technology service provider dedicated to delivering networking, CCTV, Starlink, and computer solutions across Sierra Leone.
              </p>
              <p>
                Our mission is to provide quality, reliable, and affordable technology services for homes, offices, schools, shops, institutions, and businesses. We believe technology should be secure, accessible, and dependable for everyone.
              </p>
              <p>
                With our CCTV surveillance systems, customers can monitor their homes, offices, shops, and businesses from anywhere in the world and stay informed about what is happening in real time.
              </p>
            </div>
            <div className={styles.missionStats}>
              <div className={styles.statCard}>
                <span className="text-gradient" style={{ fontSize: '3rem', fontWeight: 800 }}>8+</span>
                <p>Core Services</p>
              </div>
              <div className={styles.statCard}>
                <span className="text-gradient" style={{ fontSize: '3rem', fontWeight: 800 }}>24/7</span>
                <p>Support Available</p>
              </div>
              <div className={styles.statCard}>
                <span className="text-gradient" style={{ fontSize: '3rem', fontWeight: 800 }}>SL</span>
                <p>Serving All Sierra Leone</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.specializations} section`}>
        <div className="container">
          <h2 className="text-center">We <span className="text-gradient">Specialize</span> In</h2>
          <div className={styles.specGrid}>
            {specializations.map((s, i) => (
              <div key={i} className={styles.specCard}>
                <div className={styles.specIcon}>{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.commitment} section`}>
        <div className="container">
          <div className={styles.commitmentInner}>
            <h2>Our <span className="text-gradient">Commitment</span></h2>
            <p style={{ marginBottom: '2rem' }}>
              JTECH SOLUTION HUB is here to help all Sierra Leoneans who face different types of network-related issues. Whether it is:
            </p>
            <ul className={styles.commitList}>
              {commitments.map((c, i) => (
                <li key={i}>
                  <span className={styles.bullet}>✔</span> {c}
                </li>
              ))}
            </ul>
            <p style={{ marginTop: '2rem' }}>
              We are always ready to provide professional assistance.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
