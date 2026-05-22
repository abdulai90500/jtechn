import type { Metadata } from 'next';
import { ShieldCheck, DollarSign, Users, Star, Zap, HeartHandshake } from 'lucide-react';
import styles from './why.module.css';

export const metadata: Metadata = {
  title: 'Why Choose Us – JTECH SOLUTION HUB',
  description: 'Discover why clients across Sierra Leone trust JTECH SOLUTION HUB for professional, affordable, and reliable networking and CCTV solutions.',
};

const reasons = [
  {
    icon: <ShieldCheck size={40} />,
    title: "Professional Service",
    desc: "We deliver quality technical solutions with professionalism and dedication on every project, no matter the size.",
    color: "#3b82f6",
  },
  {
    icon: <DollarSign size={40} />,
    title: "Affordable Solutions",
    desc: "Our services are reliable and cost-effective for both homes and businesses — maximum value at fair prices.",
    color: "#10b981",
  },
  {
    icon: <Users size={40} />,
    title: "Experienced Technicians",
    desc: "Our team has practical, hands-on experience in networking, CCTV systems, Starlink, and computer maintenance.",
    color: "#06b6d4",
  },
  {
    icon: <Star size={40} />,
    title: "Customer Satisfaction",
    desc: "We prioritize customer support and satisfaction in every project we handle, ensuring you get the best results.",
    color: "#f59e0b",
  },
  {
    icon: <Zap size={40} />,
    title: "Fast Response",
    desc: "We provide quick technical assistance and troubleshooting services to minimize your downtime.",
    color: "#8b5cf6",
  },
  {
    icon: <HeartHandshake size={40} />,
    title: "Trusted Partner",
    desc: "We build lasting relationships by consistently delivering on our promises to every client.",
    color: "#ec4899",
  },
];

export default function WhyChooseUsPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className="container text-center">
          <h1 className="animate-fade-up">Why Clients <span className="text-gradient">Trust Us</span></h1>
          <p className={`${styles.heroText} animate-fade-up delay-100`}>
            JTECH SOLUTION HUB is the preferred choice for networking and security solutions across Sierra Leone.
          </p>
        </div>
      </section>

      <section className={`${styles.reasons} section`}>
        <div className="container">
          <div className={styles.reasonsGrid}>
            {reasons.map((reason, i) => (
              <div key={i} className={styles.card} style={{ '--accent-color': reason.color } as React.CSSProperties}>
                <div className={styles.iconWrap} style={{ color: reason.color, background: `${reason.color}15` }}>
                  {reason.icon}
                </div>
                <h3>{reason.title}</h3>
                <p>{reason.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.banner} section`}>
        <div className="container text-center">
          <h2>Ready to Work With <span className="text-gradient">the Best?</span></h2>
          <p style={{ maxWidth: '600px', margin: '1rem auto 2rem' }}>
            Join hundreds of satisfied clients who have trusted JTECH SOLUTION HUB with their technology needs.
          </p>
          <a href="/contact" className="btn btn-primary">Get In Touch Today</a>
        </div>
      </section>
    </>
  );
}
