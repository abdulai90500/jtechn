import type { Metadata } from 'next';
import { Camera, Wifi, Network, Settings, Monitor, Printer, Server, Cable } from 'lucide-react';
import styles from './services.module.css';

export const metadata: Metadata = {
  title: 'Services – JTECH SOLUTION HUB',
  description: 'Explore all professional services by JTECH SOLUTION HUB: CCTV installation, Starlink setup, networking, computer repairs, and more in Sierra Leone.',
};

const services = [
  {
    image: "https://source.unsplash.com/featured/?cctv",
    title: "CCTV Camera Installation",
    desc: "We install and configure CCTV surveillance systems for maximum security and peace of mind.",
    items: ["Homes", "Offices", "Schools", "Shops", "Warehouses", "Businesses"],
    highlight: "Remote monitoring from anywhere in the world."
  },
  {
    image: "https://source.unsplash.com/featured/?satellite",
    title: "Starlink Installation",
    desc: "Professional Starlink installation and setup for fast, reliable satellite internet.",
    items: ["Homes", "Offices", "Rural Areas", "Businesses"],
    highlight: "Enjoy high-speed connectivity even in remote areas."
  },
  {
    image: "https://source.unsplash.com/featured/?network",
    title: "Networking Maintenance",
    desc: "We maintain and troubleshoot networking systems to keep your connectivity stable.",
    items: ["Stable internet connectivity", "Proper network performance", "Secure communication systems"],
    highlight: "Proactive monitoring and fast issue resolution."
  },
  {
    image: "https://source.unsplash.com/featured/?router",
    title: "Networking Device Configuration",
    desc: "Professional configuration of all your networking hardware for optimal performance.",
    items: ["Routers", "Switches", "Access Points", "Wireless Devices", "Network Printers"],
    highlight: "Secure and optimized device configurations."
  },
  {
    image: "https://source.unsplash.com/featured/?computer",
    title: "Computer Repairs",
    desc: "We repair and maintain desktop computers and laptops with fast turnaround.",
    items: ["Hardware Issues", "Software Problems", "Virus Infections", "OS Errors", "Data Recovery"],
    highlight: "Expert diagnosis and repair for all brands."
  },
  {
    image: "https://source.unsplash.com/featured/?printer",
    title: "Network Printer Setup",
    desc: "We install and maintain network printers for smooth, reliable printing.",
    items: ["Offices", "Schools", "Businesses", "Computer Labs"],
    highlight: "Shared printing solutions for teams."
  },
  {
    image: "https://source.unsplash.com/featured/?hardware",
    title: "Networking Hardware Installation",
    desc: "End-to-end installation of all networking hardware components.",
    items: ["Network Switches", "Routers", "Ethernet Cables", "Access Points", "Wireless Devices"],
    highlight: "Professional installation with clean cable management."
  },
  {
    image: "https://source.unsplash.com/featured/?cable",
    title: "Ethernet Cable Maintenance",
    desc: "We keep your physical network infrastructure in top condition.",
    items: ["Replacement of damaged cables", "New cable installation", "Cable troubleshooting", "Network optimization"],
    highlight: "Reliable cabling for reliable connectivity."
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className="container text-center">
          <h1 className="animate-fade-up">Our Professional <span className="text-gradient">Services</span></h1>
          <p className={`${styles.heroText} animate-fade-up delay-100`}>
            From CCTV installation to Starlink setup and computer repairs — we cover all your technology needs across Sierra Leone.
          </p>
        </div>
      </section>

      <section className={`${styles.servicesSection} section`}>
        <div className="container">
          <div className={styles.servicesGrid}>
            {services.map((service, i) => (
              <div key={i} className={styles.serviceCard} id={`service-${i + 1}`}>
                <div className={styles.cardHeader}>
                  <img src={service.image} alt={service.title} className={styles.serviceImage} />
                  <div className={styles.serviceNumber}>0{i + 1}</div>
                </div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <ul className={styles.serviceItems}>
                  {service.items.map((item, j) => (
                    <li key={j}><span>◆</span> {item}</li>
                  ))}
                </ul>
                <p className={styles.highlight}>{service.highlight}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
