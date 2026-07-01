'use client';

'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import projectImage from '../public/images/project.svg';
import styles from './PortfolioSection.module.scss';

const projects = [
  { title: 'Design System', category: 'UI/UX Design', badge: 'Featured' },
  { title: 'Mobile App', category: 'React Web', badge: 'Popular' },
  { title: 'Marketing Site', category: 'Next.js Build', badge: 'Trending' },
];

export default function PortfolioSection() {
  return (
    <section className={styles.portfolio} id="portfolio">
      <div className="container py-5">
        <div className="d-flex justify-content-between align-items-center mb-5 flex-column flex-md-row gap-3">
          <div>
            <p className={styles.sectionLabel}>Portfolio</p>
            <h2 className={styles.heading}>Selected projects that reflect polished interfaces and smart interactions</h2>
          </div>
          <a href="#contact" className="btn btn-outline-light">View Projects</a>
        </div>

        <div className="row gy-4">
          {projects.map((project) => (
            <motion.div key={project.title} className="col-lg-4" whileHover={{ y: -10 }} transition={{ duration: 0.25 }}>
              <article className={styles.card}>
                <div className={styles.imageWrap}>
                  <Image src={projectImage} alt={project.title} />
                </div>
                <div className={styles.details}>
                  <span className={styles.badge}>{project.badge}</span>
                  <h3>{project.title}</h3>
                  <p>{project.category}</p>
                </div>
              </article>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
