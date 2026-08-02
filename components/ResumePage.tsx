'use client';

import Image from 'next/image';
import Navbar from './Navbar';
// import profileImage from '../public/images/profile.svg';
import styles from './ResumePage.module.scss';

const skills = [
  { name: 'Responsive Web Design', value: 90 },
  { name: 'Html', value: 90 },
  { name: 'Javascript', value: 50 },
  { name: 'Jquery', value: 50 },
  { name: 'Bootstrap', value: 90 },
  { name: 'React.js', value: 50 },
  { name: 'Next.js', value: 60 },
  { name: 'Photoshop', value: 70 },
  { name: 'Figma', value: 70 },
];

const languages = [
  { name: 'Punjabi', value: 100 },
  { name: 'Hindi', value: 90 },
  { name: 'English', value: 80 },
];

const experience = [
  {
    role: 'Web Designer',
    company: 'KDS Tech Solutions',
    period: 'Feb 2025 - Apr 2026',
    bullets: [
      'Analyzed client feedback to resolve design issues and improve UI.',
      'Designed dashboards and interactive data visualizations.',
      'Delivered timely design updates with proper documentation.',
      'Collaborated with cross-functional teams for consistent results.',
      'Used AI tools like Cursor to enhance development speed and efficiency.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'TOXSL TECHNOLOGIES Pvt Ltd',
    period: 'Jun 2022 - Feb 2025',
    bullets: [
      'Designing visually appealing and user-friendly website layouts.',
      'Developing and implementing website graphics, icons, and other visual elements.',
      'Collaborating with developers to ensure design compatibility with coding standards and functionality.',
      'Ensuring cross-browser and cross-platform compatibility.',
      'Optimising website performance and user experience.',
      'Conducting usability testing and gathering feedback for iterative improvements.',
    ],
  },
  {
    role: 'Web Designer Trainee',
    company: 'PixelLab',
    period: 'Nov 2021 - Jun 2022',
    bullets: [
      'Assisting in the design and development of websites.',
      'Learning new tools and technologies related to web design.',
      'Implementing responsive design principles to ensure websites function across various devices.',
    ],
  },
  {
    role: 'Graphic Designer Trainee',
    company: 'Omninos Solutions',
    period: 'Feb 2021 - Jun 2021',
    bullets: [
      'Creating visual content such as logos, flyers, etc.',
      'Collaborating with other team members, learning and implementing design software and techniques.',
    ],
  },
];

const education = [
  {
    degree: 'MCA (M.C.A(Computers))',
    score: '68.44%',
    institution: 'Panjab University, Chandigarh',
    period: 'Jul 2018 - Jun 2021',
  },
  {
    degree: 'BCA (B.C.A(Computers))',
    score: '68.8%',
    institution: 'Punjabi University Patiala',
    period: 'Jul 2014 - Jun 2017',
  },
];

export default function ResumePage() {
  return (
    <div className={styles.page}>
      <Navbar />
      <main className={styles.main}>
        <aside className={styles.sidebar}>
          <div className={styles.profileCard}>
            <div className={styles.avatar}>
              {/* <Image src={profileImage} alt="Seema Devi" /> */}
            </div>
            <h1>Seema Devi</h1>
            <p>Web Designer</p>
          </div>

          <div className={styles.panel}>
            <h2>Personal Info</h2>
            <ul>
              <li>
                <span>Phone</span>
                <strong>+91 99966 84386</strong>
              </li>
              <li>
                <span>Email</span>
                <strong>dseema530@gmail.com</strong>
              </li>
              <li>
                <span>Address</span>
                <strong>#150 Bhagwanpur, dera bassi, SAS Nagar Mohali</strong>
              </li>
            </ul>
          </div>

          <div className={styles.panel}>
            <h2>Skills</h2>
            <div className={styles.skillList}>
              {skills.map((skill) => (
                <div key={skill.name} className={styles.skillItem}>
                  <div className={styles.skillLabel}>
                    <span>{skill.name}</span>
                    <strong>{skill.value / 10}/10</strong>
                  </div>
                  <div className={styles.skillBar}>
                    <div style={{ width: `${skill.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.panel}>
            <h2>Languages</h2>
            <div className={styles.skillList}>
              {languages.map((language) => (
                <div key={language.name} className={styles.skillItem}>
                  <div className={styles.skillLabel}>
                    <span>{language.name}</span>
                    <strong>{language.value / 10}/10</strong>
                  </div>
                  <div className={styles.skillBar}>
                    <div style={{ width: `${language.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>

        <section className={styles.content}>
          <div className={styles.introCard}>
            <p className={styles.introText}>
              Experienced Frontend Developer and Web Designer with over 4+ years of experience in [Industry]. Excellent reputation for resolving problems, improving customer satisfaction, and driving overall operational improvements. Consistently saved costs while increasing profits.
            </p>
          </div>

          <div className={styles.sectionBlock}>
            <div className={styles.sectionHeader}>
              <h2>Experience</h2>
            </div>
            <div className={styles.timeline}>
              {experience.map((item, index) => (
                <div key={item.role} className={styles.timelineItem}>
                  <span className={styles.timelineDot} />
                  <div className={styles.timelineContent}>
                    <div className={styles.timelineTitle}>
                      <div>
                        <h3>{item.role}</h3>
                        <p>{item.company}</p>
                      </div>
                      <span>{item.period}</span>
                    </div>
                    <ul>
                      {item.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.sectionBlock}>
            <div className={styles.sectionHeader}>
              <h2>Education</h2>
            </div>
            <div className={styles.educationGrid}>
              {education.map((item) => (
                <article key={item.degree} className={styles.eduCard}>
                  <div className={styles.eduHeading}>
                    <div>
                      <strong>{item.degree}</strong>
                      <p>{item.institution}</p>
                    </div>
                    <span>{item.score}</span>
                  </div>
                  <p className={styles.eduPeriod}>{item.period}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
