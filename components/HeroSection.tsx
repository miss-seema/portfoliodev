'use client';

import { useEffect, useState } from 'react';
import Image, { StaticImageData } from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { heroImage } from '../src/assets';
import Navbar from './Navbar';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faDownload,
  faPaperPlane,
  faChevronLeft,
  faChevronRight,
  faGlobe,
 
  faEnvelope,
} from '@fortawesome/free-solid-svg-icons';
import {
  faGithub,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";
import styles from './HeroSection.module.scss';

interface HeroSectionProps {
  heroImage: StaticImageData;
}

export default function HeroSection({ heroImage }: HeroSectionProps) {
  const roles = ['Frontend Developer', 'UI/UX Specialist', 'Web Designer'];
  const [activeRoleIndex, setActiveRoleIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2200);

    return () => window.clearInterval(interval);
  }, [roles.length]);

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
            <div className={styles.heroContent}>
              <span className={styles.label}>HELLO, IT&apos;S ME 👋</span>
              <div className={styles.headingWrapper}>
                <h1 className={styles.title}>
                  I&apos;m <span>Seema Devi</span>
                </h1>
                <div className={styles.subtitleWrapper}>
                  <AnimatePresence mode="wait">
                    <motion.h2
                      key={roles[activeRoleIndex]}
                      className={styles.subtitle}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -16 }}
                      transition={{ duration: 0.45 }}
                    >
                      {roles[activeRoleIndex]}
                    </motion.h2>
                  </AnimatePresence>
                </div>
              </div>

              <p className={styles.description}>
                Crafting high-performance, responsive, and user-centric web experiences with over 4 years of expertise in modern frontend technologies.
              </p>

              <div className={`d-flex flex-wrap gap-3 mt-5 ${styles.heroActions}`}>
                <a href="#contact" className="btn btn-primary btn-lg">
                  <FontAwesomeIcon icon={faPaperPlane} className="me-2" /> Contact Me
                </a>
                <a href="/frontendseemacv.pdf" className="btn btn-outline-light btn-lg" download>
                  <FontAwesomeIcon icon={faDownload} className="me-2" /> Download CV
                </a>
              </div>

              <div className={styles.heroSocials}>
                <span>Follow Me</span>
                <div className={styles.socialIcons}>
                  {/* <a href="#" aria-label="Website">
                    <FontAwesomeIcon icon={faGlobe} />
                  </a> */}
                  <a
  href="https://github.com/miss-seema"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="GitHub"
>
  <FontAwesomeIcon icon={faGithub} />
</a>

<a
  href="https://www.linkedin.com/in/seema-devi-216989241"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="LinkedIn"
>
  <FontAwesomeIcon icon={faLinkedin} />
</a>
                  <div className={styles.contactItem}>
  <a href="mailto:dseema530@gmail.com" aria-label="Email">
    <FontAwesomeIcon icon={faEnvelope} />
  </a>
  
</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="col-lg-6"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className={styles.heroMedia}>
              <div className={styles.heroCard}>
                <Image src={heroImage} alt="Seema Devi portrait" className={styles.heroImage} priority />
                <div className={styles.heroBadge}>
                  <p>Frontend Developer</p>
                  <span>UI/UX Specialist</span>
                </div>
              </div>

              <div className={styles.heroControls}>
                <button type="button" className={styles.heroControlButton} aria-label="Previous slide">
                  <FontAwesomeIcon icon={faChevronLeft} />
                </button>
                <button type="button" className={styles.heroControlButton} aria-label="Next slide">
                  <FontAwesomeIcon icon={faChevronRight} />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
