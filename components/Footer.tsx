import styles from './Footer.module.scss';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container py-4">
        <div className="row justify-content-between align-items-center g-3">
          <div className="col-auto">
            <p className={styles.copyright}>&copy; 2025 Seema Devi. All rights reserved.</p>
          </div>
          <div className="col-auto">
            <nav className={styles.navFooter}>
              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#portfolio">Work</a>
              <a href="#contact">Contact</a>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
