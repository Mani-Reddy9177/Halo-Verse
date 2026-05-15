import { useState, useEffect } from "react";
import styles from "./Navbar.module.css";

const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "blog", label: "Blog" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({ activePage, setActivePage }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.inner}>
        <button className={styles.logo} onClick={() => setActivePage("home")}>
          <span className={styles.logoIcon}>⬡</span>
          <span className={styles.logoText}>HALO<span className={styles.logoAccent}>VERSE</span></span>
        </button>

        <ul className={`${styles.links} ${menuOpen ? styles.open : ""}`}>
          {navLinks.map((link) => (
            <li key={link.id}>
              <button
                className={`${styles.link} ${activePage === link.id ? styles.active : ""}`}
                onClick={() => { setActivePage(link.id); setMenuOpen(false); }}
              >
                {link.label}
                {activePage === link.id && <span className={styles.activeDot} />}
              </button>
            </li>
          ))}
        </ul>

        <button className={styles.cta} onClick={() => setActivePage("contact")}>
          Launch App
        </button>

        <button className={styles.hamburger} onClick={() => setMenuOpen(!menuOpen)}>
          <span className={menuOpen ? styles.bar1Open : styles.bar1} />
          <span className={menuOpen ? styles.bar2Open : styles.bar2} />
          <span className={menuOpen ? styles.bar3Open : styles.bar3} />
        </button>
      </div>
    </nav>
  );
}
