import Link from 'next/link';
import { 
  Camera, Wifi, Wrench, Printer, Network, 
  Shield, PhoneCall, CheckCircle2, MessageCircle
} from 'lucide-react';
import styles from './page.module.css';
import HeroSlideshow from '@/components/HeroSlideshow';

export default function Home() {
  const services = [
    { title: "CCTV Installation", icon: <Camera size={28} />, desc: "Professional surveillance systems for homes and businesses." },
    { title: "Starlink Setup", icon: <Wifi size={28} />, desc: "Fast & reliable satellite internet connectivity installation." },
    { title: "Computer Repairs", icon: <Wrench size={28} />, desc: "Expert hardware and software troubleshooting." },
    { title: "Network Maintenance", icon: <Network size={28} />, desc: "Stable internet connectivity and network performance." },
    { title: "Router Configuration", icon: <Shield size={28} />, desc: "Secure setup for routers, switches, and access points." },
    { title: "Printer Setup", icon: <Printer size={28} />, desc: "Network printer installation for offices and schools." }
  ];

  const features = [
    "Professional Technical Support",
    "Affordable Pricing",
    "Fast & Reliable Service",
    "Experienced Technicians",
    "Home & Business Solutions",
    "Customer Satisfaction Guaranteed"
  ];

  return (
    <>
      <section className={styles.hero}>
        <div className={`container ${styles.heroContent}`}>
          <div className={styles.heroText_col}>
            <h1 className={`${styles.heroTitle} animate-fade-up`}>
              Secure & Connect Your World with <span className="text-gradient">JTECH</span>
            </h1>
            <p className={`${styles.heroSubtitle} animate-fade-up delay-100`}>
              Maintenance of Networking Devices & CCTV Solutions in Sierra Leone
            </p>
            <p className={`${styles.heroDesc} animate-fade-up delay-200`}>
              Professional networking, CCTV installation, Starlink setup, computer repairs, and network maintenance services for homes, offices, schools, and businesses.
            </p>
            <div className={`${styles.heroActions} animate-fade-up delay-300`}>
              <Link href="/contact" className="btn btn-primary animate-pulse-glow">
                Get a Free Quote
              </Link>
              <Link href="/services" className="btn btn-outline">
                Explore Services
              </Link>
            </div>
          </div>
          <div className={`${styles.heroSlideshow_col} animate-fade-up delay-200`}>
            <HeroSlideshow />
          </div>
        </div>
      </section>
<section className={styles.homeProfile}>
  <div className="container">
    <div className={styles.profileGrid}>
      <div className={`${styles.profileImageWrapper} animate-fade-left`}>
        <img src="/profile.jpg" alt="JTech Leadership Profile" className={`${styles.profileImage} animate-float`} />
      </div>
      <div className={`${styles.profileContent} animate-fade-right delay-100`}>
        <span className={styles.profileBadge}>Leadership Profile</span>
        <h2 className={styles.profileTitle}>JTech Solution Hub</h2>
        <p className={styles.profileText}>
          JTech Solution Hub is here to help all Sierra Leoneans who face all types of network related issues.
          Be it maintenance of network Ethernet cables both old and new.
        </p>
        <p className={styles.profileText}>
          We install CCTV surveillance cameras wherein, you can be anywhere around the world and know what is happening at home, offices etc.
        </p>
        <p className={styles.profileHighlight}>
          Also; if you are interested and want to join the team and learn how to run network cables, configuration of switches, routers, and installation of CCTV cameras you are welcome on board.
        </p>
      </div>
    </div>
  </div>
</section>

      <section className={styles.services}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2>Our Core <span className="text-gradient">Services</span></h2>
            <p>Comprehensive technology solutions tailored for your needs.</p>
          </div>
          
          <div className={styles.serviceGrid}>
            {services.map((service, idx) => (
              <div key={idx} className={styles.serviceCard}>
                <div className={styles.serviceIcon}>
                  {service.icon}
                </div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center" style={{ marginTop: '3rem' }}>
            <Link href="/services" className="btn btn-outline">View All 8 Services</Link>
          </div>
        </div>
      </section>

      <section className={styles.features}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2>Why Choose <span className="text-gradient">Us?</span></h2>
            <p>We deliver excellence and reliability in every project.</p>
          </div>
          
          <div className={styles.featureList}>
            {features.map((feature, idx) => (
              <div key={idx} className={styles.featureItem}>
                <CheckCircle2 size={24} />
                <span style={{ fontWeight: 600 }}>{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.cta}>
        <div className="container">
          <h2>Ready to Upgrade Your <span className="text-gradient">Security & Network?</span></h2>
          <p style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.2rem', marginTop: '1rem' }}>
            Call us today for a consultation or professional assistance anywhere in Sierra Leone.
          </p>
          
          <div className={styles.contactGrid}>
            <a
              href="https://wa.me/23276919374?text=Hello%20JTech%20Solution%20Hub%2C%20I%20need%20your%20services."
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactCard}
            >
              <div className={styles.contactCardIcons}>
                <PhoneCall size={28} />
                <span className={styles.waBadge}>
                  <MessageCircle size={16} />
                  WhatsApp
                </span>
              </div>
              <h3>+232 76-919374</h3>
              <p>Primary Line</p>
            </a>
            <a
              href="https://wa.me/23288541001?text=Hello%20JTech%20Solution%20Hub%2C%20I%20need%20your%20services."
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactCard}
            >
              <div className={styles.contactCardIcons}>
                <PhoneCall size={28} />
                <span className={styles.waBadge}>
                  <MessageCircle size={16} />
                  WhatsApp
                </span>
              </div>
              <h3>+232 88-541001</h3>
              <p>Secondary Line</p>
            </a>
            <a
              href="https://wa.me/23234136588?text=Hello%20JTech%20Solution%20Hub%2C%20I%20need%20your%20services."
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactCard}
            >
              <div className={styles.contactCardIcons}>
                <PhoneCall size={28} />
                <span className={styles.waBadge}>
                  <MessageCircle size={16} />
                  WhatsApp
                </span>
              </div>
              <h3>+232 34-136588</h3>
              <p>Support Line</p>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
