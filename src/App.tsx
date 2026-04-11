import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import ChallengesSolutions from "./components/ChallengesSolutions";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ProjectDetail from "./components/ProjectDetail";
import ResumeView from "./components/ResumeView";
import { AnimatePresence, motion } from "motion/react";

export default function App() {
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [isResumeView, setIsResumeView] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === "#resume" || window.location.hash === "#resume-download") {
        setIsResumeView(true);
      }
    };
    window.addEventListener("hashchange", handleHashChange);
    handleHashChange();
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const handleProjectSelect = (title: string) => {
    setSelectedProject(title);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHome = () => {
    setSelectedProject(null);
    setIsResumeView(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenResumeView = () => {
    setIsResumeView(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <Navbar onHome={handleBackToHome} />
      <main>
        <AnimatePresence mode="wait">
          {isResumeView ? (
            <motion.div key="resume">
              <ResumeView onBack={handleBackToHome} />
            </motion.div>
          ) : !selectedProject ? (
            <div key="home">
              <Hero onOpenResume={handleOpenResumeView} />
              <About />
              <ChallengesSolutions />
              <Projects onSelectProject={handleProjectSelect} />
              <Contact />
            </div>
          ) : (
            <motion.div key="detail">
              <ProjectDetail 
                projectTitle={selectedProject!} 
                onBack={handleBackToHome} 
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}
