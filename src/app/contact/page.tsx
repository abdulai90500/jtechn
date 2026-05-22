import type { Metadata } from 'next';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import styles from './contact.module.css';

export const metadata: Metadata = {
  title: 'Contact Us – JTECH SOLUTION HUB',
  description: 'Get in touch with JTECH SOLUTION HUB for networking, CCTV, Starlink, and computer repair services in Sierra Leone. Call, email, or visit our office.',
};

const contacts = [
  {
    icon: <Phone size={28} />,
    label: "Phone Lines",
    values: [
      { display: "+232 76-919374", wa: "https://wa.me/23276919374?text=Hello%20JTech%2C%20I%20need%20your%20services." },
      { display: "+232 88-541001", wa: "https://wa.me/23288541001?text=Hello%20JTech%2C%20I%20need%20your%20services." },
      { display: "+232 34-136588", wa: "https://wa.me/23234136588?text=Hello%20JTech%2C%20I%20need%20your%20services." },
    ],
    color: "#25d366",
    isPhone: true
  },
  {
    icon: <Mail size={28} />,
    label: "Email Address",
    values: [{ display: "sar.kargbo@gmail.com", wa: null }],
    color: "#06b6d4",
    isPhone: false
  },
  {
    icon: <MapPin size={28} />,
    label: "Office Address",
    values: [
      { display: "1A Forest Road, Hill Station", wa: null },
      { display: "Freetown, Sierra Leone", wa: null },
    ],
    color: "#10b981",
    isPhone: false
  },
];

export default function ContactPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className="container text-center">
          <h1 className="animate-fade-up">Get In <span className="text-gradient">Touch</span></h1>
          <p className={`${styles.heroText} animate-fade-up delay-100`}>
            We&apos;re ready to help with your networking, CCTV, or technology needs. Reach out today.
          </p>
        </div>
      </section>

      <section className={`${styles.contactSection} section`}>
        <div className="container">
          <div className={styles.contactGrid}>
            {contacts.map((c, i) => (
              <div key={i} className={styles.contactCard}>
                <div className={styles.contactIcon} style={{ color: c.color, background: `${c.color}18` }}>
                  {c.icon}
                </div>
                <h3>{c.label}</h3>
                {c.isPhone && (
                  <span className={styles.waBadgeContact}>
                    <MessageCircle size={13} /> WhatsApp
                  </span>
                )}
                <div className={styles.contactValues}>
                  {c.values.map((v, j) => (
                    v.wa ? (
                      <a
                        key={j}
                        href={v.wa}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.waLink}
                      >
                        {v.display}
                      </a>
                    ) : (
                      <p key={j}>{v.display}</p>
                    )
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.formSection} section`}>
        <div className="container">
          <div className={styles.formWrapper}>
            <h2 className="text-center">Send Us a <span className="text-gradient">Message</span></h2>
            <p className="text-center" style={{ marginBottom: '2.5rem' }}>
              Fill out the form below and we will get back to you as soon as possible.
            </p>
            <form className={styles.form} id="contact-form">
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="name">Full Name</label>
                  <input type="text" id="name" name="name" placeholder="Your full name" required />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="phone">Phone Number</label>
                  <input type="tel" id="phone" name="phone" placeholder="+232 ..." />
                </div>
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" name="email" placeholder="your@email.com" />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="service">Service Needed</label>
                <select id="service" name="service">
                  <option value="">Select a service...</option>
                  <option>CCTV Camera Installation</option>
                  <option>Starlink Installation</option>
                  <option>Networking Maintenance</option>
                  <option>Router/Switch Configuration</option>
                  <option>Computer Repairs</option>
                  <option>Network Printer Setup</option>
                  <option>Ethernet Cable Maintenance</option>
                  <option>Training / Internship</option>
                  <option>Other</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows={5} placeholder="Describe your issue or request..."></textarea>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem' }} id="submit-contact">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
