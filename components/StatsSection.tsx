'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import styles from './StatsSection.module.scss';
import {
  HtmlLogo,
  CssLogo,
  SassLogo,
  BootstrapLogo,
  JsLogo,
  JQueryLogo,
  ReactLogo,
  NextLogo,
  ViteLogo,
  GitLogo,
  GithubLogo,
  FigmaLogo,
  PhotoshopLogo,
} from "../src/assets";

const expertise = [
  { label: "HTML5", value: "98%", image: HtmlLogo },
  { label: "CSS3", value: "96%", image: CssLogo },
  { label: "SASS / SCSS", value: "84%", image: SassLogo },
  { label: "Bootstrap", value: "90%", image: BootstrapLogo },

  { label: "JavaScript (ES6+)", value: "70%", image: JsLogo },
  { label: "jQuery", value: "70%", image: JQueryLogo },
  { label: "React.js", value: "70%", image: ReactLogo },
  { label: "Next.js", value: "70%", image: NextLogo },

  { label: "Git", value: "80%", image: GitLogo },
  { label: "GitHub", value: "80%", image: GithubLogo },
  { label: "Figma", value: "80%", image: FigmaLogo },
  { label: "Adobe Photoshop", value: "88%", image: PhotoshopLogo },
];

export default function StatsSection() {
  return (
    <section className={styles.expertise} id="expertise">
      <div className="container py-5">
        <div className={styles.sectionHeader}>
          <h2>My Expertise</h2>
          <div className={styles.underline} />
        </div>

        <div className="row g-4 justify-content-center">
          {expertise.map((item) => (
  <motion.div
    key={item.label}
    className="col-12 col-sm-6 col-md-4 col-xl-2"
    whileHover={{ y: -10 }}
    transition={{ type: "spring", stiffness: 220, damping: 18 }}
  >
    <div className={styles.card}>
      <div className={styles.iconWrapper}>
        <Image
          src={item.image}
          alt={item.label}
          width={48}
          height={48}
          className={styles.skillIcon}
        />
      </div>

      <p className={styles.skillLabel}>{item.label}</p>
      <p className={styles.skillValue}>{item.value}</p>
    </div>
  </motion.div>
))}
        </div>
      </div>
    </section>
  );
}
