'use client';

import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBriefcase } from '@fortawesome/free-solid-svg-icons';
import styles from './ExperienceSection.module.scss';

const experience = [
  {
    period: '2025 — 2026',
    title: 'Web Designer',
    company: 'KDS Tech Solutions',
    bullets: [
      'Analyzed client feedback to resolve design issues and improve UI.',
      'Designed dashboards and interactive data visualizations.',
      'Used AI tools like Cursor to enhance development speed and efficiency.',
    ],
  },
  {
    period: '2022 — 2025',
    title: 'Web Designer',
    company: 'Toxsl Technologies Pvt. Ltd.',
    bullets: [
      'Designing visually appealing and user-friendly website layouts.',
      'Developing and implementing website graphics, icons, and other visual elements.',
      'Collaborating with developers to ensure design compatibility.',
    ],
  },
  {
    period: '2021 — 2022',
    title: 'Web Designer (Intern)',
    company: 'Pixlerlab',
    bullets: [
      'Assisting in the design and development of websites while learning new tools and responsive design principles.',
    ],
  },
  {
    period: 'Feb 2021 — Aug 2021',
    title: 'Graphic Designer (Intern)',
    company: 'Omninos Solutions',
    bullets: [
      'Creating visual content such as logos, flyers, etc., and learning professional design techniques.',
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
              key={`${item.company}-${item.period}`}
              className="col-lg-6"
              whileHover={{ y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <article className={styles.card}>
                <span className={styles.dateBadge}>{item.period}</span>
                <div className={styles.cardHeader}>
                  <div>
                    <h3>{item.title}</h3>
                    <p className={styles.company}>{item.company}</p>
                  </div>
                </div>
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
