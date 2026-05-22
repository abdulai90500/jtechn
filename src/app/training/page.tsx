import type { Metadata } from 'next';
import { GraduationCap, Users, Zap, BookOpen } from 'lucide-react';
import Link from 'next/link';
import styles from './training.module.css';

export const metadata: Metadata = {
  title: 'Training & Opportunities – JTECH SOLUTION HUB',
  description: 'Join JTECH SOLUTION HUB and learn practical networking, CCTV installation, and IT skills. Open to students, youth, and tech enthusiasts in Sierra Leone.',
};

const trainingAreas = [
  "Running network cables",
  "Configuration of switches",
  "Router setup and configuration",
  "CCTV camera installation",
  "Networking maintenance",
  "Network troubleshooting",
  "Internet setup and support",
];

const audience = [
  { icon: <GraduationCap size={32} />, label: "Students" },
  { icon: <Users size={32} />, label: "Young People" },
  { icon: <Zap size={32} />, label: "Tech Enthusiasts" },
  { icon: <BookOpen size={32} />, label: "Future IT Pros" },
];

export default function TrainingPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className="container text-center">
          <h1 className="animate-fade-up">Join Our <span className="text-gradient">Team</span></h1>
          <p className={`${styles.heroText} animate-fade-up delay-100`}>
            Are you interested in learning networking and CCTV installation skills? JTECH SOLUTION HUB is ready to train you.
          </p>
        </div>
      </section>

      <section className={`${styles.audienceSection} section`}>
        <div className="container">
          <h2 className="text-center">Who Is This <span className="text-gradient">For?</span></h2>
          <div className={styles.audienceGrid}>
            {audience.map((a, i) => (
              <div key={i} className={styles.audienceCard}>
                <div className={styles.audienceIcon}>{a.icon}</div>
                <h3>{a.label}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.trainingSection} section`}>
        <div className="container">
          <div className={styles.trainingGrid}>
            <div className={styles.trainingText}>
              <h2>What You Will <span className="text-gradient">Learn</span></h2>
              <p style={{ marginBottom: '2rem' }}>
                Whether you are a beginner or already have some experience, you are welcome on board to learn and grow with our team.
              </p>
              <ul className={styles.trainingList}>
                {trainingAreas.map((area, i) => (
                  <li key={i}>
                    <span className={styles.bullet}>✔</span>
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.cta}>
              <div className={styles.ctaCard}>
                <h3>Ready to Get Started?</h3>
                <p>
                  Reach out to us today to inquire about training slots, availability, and how to begin your journey with JTECH SOLUTION HUB.
                </p>
                <Link href="/contact" className="btn btn-primary" style={{ marginTop: '1rem' }}>
                  Contact Us to Enroll
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
