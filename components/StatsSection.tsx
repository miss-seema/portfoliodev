'use client';

import { motion } from 'framer-motion';
import styles from './StatsSection.module.scss';

const stats = [
  { label: 'Happy Clients', value: '50+' },
  { label: 'Projects Completed', value: '120+' },
  { label: 'Years Experience', value: '4+' },
  { label: 'Coffee Cups', value: '1k+' },
];

export default function StatsSection() {
  return (
    <section className={styles.stats}>
      <div className="container py-5">
        <div className="row g-4">
          {stats.map((item) => (
            <motion.div
              key={item.label}
              className="col-6 col-md-3"
              whileHover={{ y: -8 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            >
              <div className={styles.card}>
                <h3>{item.value}</h3>
                <p>{item.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
