'use client';

'use client';

import Image, { StaticImageData } from 'next/image';
import { motion } from 'framer-motion';
import Navbar from './Navbar';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDownload, faPaperPlane } from '@fortawesome/free-solid-svg-icons';
import styles from './HeroSection.module.scss';

interface HeroSectionProps {
  heroImage: StaticImageData;
}

export default function HeroSection({ heroImage }: HeroSectionProps) {
  return (
    <section className={styles.hero} id="home">
      <Navbar />
      <div className="container py-5 pt-lg-7">
        <div className="row align-items-center gy-5">
          <motion.div
            className="col-lg-6"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className={styles.label}>HELLO, I'M</span>
            <h1 className={styles.title}>
              I'm <span>Seema Devi</span>
            </h1>
            <h2 className={styles.subtitle}>Frontend Developer</h2>
            <p className={styles.description}>Crafting modern, high-performance web experiences with clean design, responsive layouts, and polished motion.</p>
            <div className="d-flex flex-wrap gap-3 mt-4">
              <a href="#contact" className="btn btn-primary btn-lg">
                <FontAwesomeIcon icon={faPaperPlane} className="me-2" /> Contact Me
              </a>
              <a href="/SeemaDeviResume.pdf" className="btn btn-outline-light btn-lg" download>
                <FontAwesomeIcon icon={faDownload} className="me-2" /> Download CV
              </a>
            </div>
          </motion.div>

          <motion.div
            className="col-lg-6"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className={styles.heroImageWrapper}>
              <Image src={heroImage} alt="Seema Devi portrait" priority />
              <div className={styles.heroBadge}>
                <p>Frontend Developer</p>
                <span>UI/UX Specialist</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
