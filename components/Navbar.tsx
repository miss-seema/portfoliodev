'use client';

import styles from './Navbar.module.scss';

const links = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  return (
    <header className={styles.navbar}>
      <div className="container d-flex align-items-center justify-content-between">
        <a className={styles.brand} href="#home">
          <span>SD</span>
        </a>

        <nav className={styles.navLinks}>
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className={`btn btn-primary btn-sm ${styles.cta}`}>
          Hire Me
        </a>
      </div>
    </header>
  );
}
