'use client';

import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGraduationCap } from '@fortawesome/free-solid-svg-icons';
import styles from './EducationSection.module.scss';

const education = [
  {
    title: 'Masters of Computer Applications',
    institution: 'University of Technology',
    period: '2018 - 2021',
    description: 'Specialized in modern frontend development and software architecture.',
  },
  {
    title: 'Bachelor of Computer Application',
    institution: 'Premier University',
    period: '2014 - 2018',
    description: 'Focused on programming fundamentals and web technologies.',
  },
];

// const stats = [
//   { label: 'Happy Clients', value: '50+' },
//   { label: 'Projects Completed', value: '120+' },
//   { label: 'Years Experience', value: '4+' },
//   { label: 'Certificates', value: '1k+' },
// ];

export default function EducationSection() {
  return (
    <section className={styles.education} id="education">
      <div className="container py-5">
        <div className="row align-items-center mb-5">
          <div className="col-lg-7">
            <span className={styles.sectionLabel}>Education & Achievements</span>
            <h2 className={styles.heading}>Academic experience and measurable project outcomes.</h2>
          </div>
        </div>

        <div className="row gy-4">
          {education.map((item) => (
            <motion.div key={item.title} className="col-lg-6" whileHover={{ y: -6 }} transition={{ duration: 0.25 }}>
              <article className={styles.card}>
                <div className={styles.cardHeader}>
                  <span className={styles.iconWrapper}>
                    <FontAwesomeIcon icon={faGraduationCap} />
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p className={styles.institution}>{item.institution}</p>
                  </div>
                </div>
                <p className={styles.period}>{item.period}</p>
                <p className={styles.description}>{item.description}</p>
              </article>
            </motion.div>
          ))}
        </div>

        {/* <div className="row row-cols-1 row-cols-md-4 g-3 mt-4">
          {stats.map((item) => (
            <motion.div key={item.label} whileHover={{ y: -4 }} transition={{ duration: 0.25 }}>
              <div className={styles.statCard}>
                <h3>{item.value}</h3>
                <p>{item.label}</p>
              </div>
            </motion.div>
          ))}
        </div> */}
      </div>
    </section>
  );
}
