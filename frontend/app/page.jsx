import AboutSection from "./components/AboutSection";
import BackToTop from "./components/BackToTop";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import Header from "./components/Header";
import IntroGridRegion from "./components/IntroGridRegion";
import ProjectsSection from "./components/ProjectsSection";
import SkillsSection from "./components/SkillsSection";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <IntroGridRegion>
          <AboutSection />
        </IntroGridRegion>
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
