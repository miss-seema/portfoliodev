'use client';

'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Project1, Project2, Project3, Project4, Project5 } from '../src/assets';
import styles from './PortfolioSection.module.scss';

const projects = [
  {
    title: "Crestline Creative",
    category: "HTML/CSS",
    badge: "Featured",
    image: Project1,
    link: "https://miss-seema.github.io/crestlinecreative/",
  },
  {
    title: "Auto Mobile Site",
    category: "React.js Web",
    badge: "Popular",
    image: Project2,
    link: "https://miss-seema.github.io/ssmotor/",
  },
  {
    title: "Scrunchies Site",
    category: "HTML/CSS",
    badge: "New",
    image: Project3,
    link: "https://miss-seema.github.io/scrunchies/",
  },
   {
    title: "Voltique",
    category: "Next.js Web",
    badge: "New",
    image: Project4,
    link: "https://voltique-lyart.vercel.app/",
  },
   {
    title: "Dabbaroti",
    category: "React.js Web",
    badge: "New",
    image: Project5,
    link: "https://dabbaroti.com",
  },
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
    <motion.div
      key={project.title}
      className="col-lg-4"
      whileHover={{ y: -10 }}
      transition={{ duration: 0.25 }}
    >
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.cardLink}
      >
        <article className={styles.card}>
          <div className={styles.imageWrap}>
  <Image
    src={project.image}
    alt={project.title}
    width={500}
    height={300}
  />
</div>

          <div className={styles.details}>
            <span className={styles.badge}>{project.badge}</span>
            <h3>{project.title}</h3>
            <p>{project.category}</p>
          </div>
        </article>
      </a>
    </motion.div>
  ))}
</div>
      </div>
    </section>
  );
}
