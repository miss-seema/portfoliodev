'use client';

import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBriefcase } from '@fortawesome/free-solid-svg-icons';
import styles from './ExperienceSection.module.scss';

const experience = [
  {
    title: 'Frontend Developer',
    company: 'TechWave Solutions',
    period: '2022 - Present',
    bullets: [
      'Built responsive web apps with Next.js and Bootstrap.',
      'Improved load speed by 32% through performance optimizations.',
      'Led UI system design and component reuse for multiple products.',
    ],
  },
  {
    title: 'UI Developer',
    company: 'Creative Studio',
    period: '2020 - 2022',
    bullets: [
      'Designed user-friendly dashboards and CMS interfaces.',
      'Collaborated cross-functionally with designers and QA.',
      'Implemented accessibility improvements and QA workflows.',
    ],
  },
];

export default function ExperienceSection() {
  return (
    <section className={styles.experience} id="experience">
      <div className="container py-5">
        <div className="row align-items-center mb-5">
          <div className="col-lg-7">
            <span className={styles.sectionLabel}>Professional Experience</span>
            <h2 className={styles.heading}>Career timeline focused on frontend product delivery.</h2>
          </div>
        </div>

        <div className="row gy-4">
          {experience.map((item) => (
            <motion.div
              key={item.title}
              className="col-lg-6"
              whileHover={{ y: -6 }}
              transition={{ duration: 0.25 }}
            >
              <article className={styles.card}>
                <div className={styles.cardHeader}>
                  <span className={styles.iconWrapper}>
                    <FontAwesomeIcon icon={faBriefcase} />
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p className={styles.company}>{item.company}</p>
                  </div>
                </div>
                <p className={styles.period}>{item.period}</p>
                <ul className={styles.bullets}>
                  {item.bullets.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </article>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
