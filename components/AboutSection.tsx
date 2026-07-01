'use client';

'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import laptopImage from '../public/images/laptop.svg';
import styles from './AboutSection.module.scss';

export default function AboutSection() {
  return (
    <section className={styles.about} id="about">
      <div className="container py-5">
        <div className="row align-items-center gy-5">
          <div className="col-lg-6 order-lg-2">
            <motion.div
              className={styles.card}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className={styles.imageWrap}>
                <Image src={laptopImage} alt="Coding workspace" />
              </div>
              <div className={styles.featureDetails}>
                <span>Professional Web Design</span>
                <p>Delivering polished, responsive interfaces and accessible experiences that convert visitors into customers.</p>
                <div className={styles.detailList}>
                  <div>
                    <strong>4+</strong>
                    <span>Years experience</span>
                  </div>
                  <div>
                    <strong>120+</strong>
                    <span>Projects completed</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="col-lg-6 order-lg-1">
            <div className={styles.content}>
              <span className={styles.sectionLabel}>About Me</span>
              <h2 className={styles.headline}>I build premium frontend experiences that feel fast and modern.</h2>
              <p className={styles.text}>I’m a frontend developer with a strong focus on creating scalable web apps, improved accessibility, and performance-first UI systems. I bring design-driven thinking and production-ready code to every project.</p>
              <ul className={styles.list}>
                <li>Clean, reusable component architecture</li>
                <li>Pixel-perfect responsive design</li>
                <li>SEO-ready markup with fast interactions</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
