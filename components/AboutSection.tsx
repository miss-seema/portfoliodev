'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { LaptopImage } from '../src/assets';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faUser,
  faMapPin,
  faEnvelope,
  faSuitcase,
  faDownload,
} from '@fortawesome/free-solid-svg-icons';
import styles from './AboutSection.module.scss';

export default function AboutSection() {
  return (
    <section className={styles.about} id="about">
      <div className="container py-5">
        <div className="row align-items-center gy-5">
          <div className="col-lg-6 order-lg-2">
            <motion.div
              className={styles.imageCard}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className={styles.imageWrapper}>
                <Image src={LaptopImage} alt="Coding workspace" className={styles.image} />
              </div>
              <div className={styles.experienceBadge}>
                <strong>4+</strong>
                <span>Years of Exp</span>
              </div>
            </motion.div>
          </div>

          <div className="col-lg-6 order-lg-1">
            <div className={styles.info}>
              <span className={styles.sectionLabel}>Who Am I?</span>
              <h2 className={styles.title}>Crafting Modern Web Experiences
</h2>
              <p className={styles.description}>
                Detail-oriented Frontend Developer and Web Designer with 4+ years of experience in building responsive, user-friendly websites. Skilled in modern web technologies and design principles, with a strong focus on performance, usability, and clean code. A collaborative team player with excellent problem-solving abilities.
              </p>

              <div className={styles.contactGrid}>
                <div className={styles.contactItem}>
                  <FontAwesomeIcon icon={faUser} />
                  <div>
                    <span>Name</span>
                    <strong>Seema Devi</strong>
                  </div>
                </div>
                <div className={styles.contactItem}>
                  <FontAwesomeIcon icon={faEnvelope} />
                  <div>
                    <span>Email</span>
                    <strong>dseema530@gmail.com</strong>
                  </div>
                </div>
                <div className={styles.contactItem}>
                  <FontAwesomeIcon icon={faMapPin} />
                  <div>
                    <span>Location</span>
                    <strong>#150 Bhagwanpur, dera bassi, SAS Nagar Mohali</strong>
                  </div>
                </div>
                <div className={styles.contactItem}>
                  <FontAwesomeIcon icon={faSuitcase} />
                  <div>
                    <span>Full Time</span>
                    <strong>Available</strong>
                  </div>
                </div>
              </div>

              <a href="/frontendseemacv.pdf" className="btn btn-primary btn-lg mt-4" download>
                <FontAwesomeIcon icon={faDownload} className="me-2" /> Download CV
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
