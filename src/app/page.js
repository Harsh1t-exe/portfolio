import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ProjectsSection from '@/components/ProjectsSection';
import GitHubProjects from '@/components/GitHubProjects';
import PublicationsSection from '@/components/PublicationsSection';
import ResumeSection from '@/components/ResumeSection';
import SkillsSection from '@/components/SkillsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import personalData from '@/data/personalData';
import projects from '@/data/projects';

export const metadata = {
  title: 'Harshit Kumar - Full Stack Developer',
  description: 'Portfolio of Harshit Kumar showcasing web development projects built with React, Node.js, and more.',
  keywords: 'developer, portfolio, React, Node.js, full-stack',
};

export default function Home() {
  return (
    <main className="w-full min-h-screen bg-dark overflow-hidden">
      <Navbar />
      <HeroSection personalData={personalData} />
      <AboutSection personalData={personalData} />
      <ProjectsSection projects={projects} />
      <GitHubProjects />
      <PublicationsSection />
      <ResumeSection />
      <SkillsSection skills={personalData.skills} />
      <ContactSection personalData={personalData} />
      <Footer />
    </main>
  );
}
