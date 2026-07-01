import Image from 'next/image';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import StatsSection from '../components/StatsSection';
import PortfolioSection from '../components/PortfolioSection';
import ExperienceSection from '../components/ExperienceSection';
import EducationSection from '../components/EducationSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import heroImage from '../public/images/hero.svg';

export default function Home() {
  return (
    <main>
      <HeroSection heroImage={heroImage} />
      <AboutSection />
      <StatsSection />
      <PortfolioSection />
      <ExperienceSection />
      <EducationSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
