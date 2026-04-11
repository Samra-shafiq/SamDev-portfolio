import { motion } from "motion/react";
import { PROJECTS } from "@/src/constants";
import TodoDemo from "./demos/TodoDemo";
import PomodoroDemo from "./demos/PomodoroDemo";
import CalculatorDemo from "./demos/CalculatorDemo";
import QuizDemo from "./demos/QuizDemo";
import NetflixDemo from "./demos/NetflixDemo";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import ProjectHeader from "./project/ProjectHeader";
import ProjectCaseStudy from "./project/ProjectCaseStudy";

interface ProjectDetailProps {
  projectTitle: string;
  onBack: () => void;
}

export default function ProjectDetail({ projectTitle, onBack }: ProjectDetailProps) {
  const project = PROJECTS.find(p => p.title === projectTitle);

  if (!project) return null;

  const renderDemo = () => {
    switch (projectTitle) {
      case "To-Do App":
        return <TodoDemo />;
      case "Pomodoro Focus Timer":
        return <PomodoroDemo />;
      case "Modern Calculator":
        return <CalculatorDemo />;
      case "Basic Quiz App":
        return <QuizDemo />;
      case "Netflix Clone":
        return <NetflixDemo />;
      default:
        return (
          <div className="p-12 text-center text-muted-foreground">
            Demo for {projectTitle} is coming soon!
          </div>
        );
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="min-h-screen bg-background pt-24 pb-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Button 
          variant="ghost" 
          onClick={onBack}
          className="mb-12 hover:bg-primary/10 text-primary font-bold group"
        >
          <ArrowLeft className="mr-2 h-5 w-5 transition-transform group-hover:-translate-x-1" />
          Back to Portfolio
        </Button>

        <div className="mb-24">
          <ProjectHeader 
            title={project.title}
            description={project.description}
            github={project.github}
            link={project.link}
          />
        </div>

        <ProjectCaseStudy 
          title={project.title}
          image={project.image}
          problem={project.caseStudy?.problem}
          solution={project.caseStudy?.solution}
          features={project.caseStudy?.features}
        />

        <div className="space-y-12">
          <div className="text-center">
            <h2 className="text-4xl font-display font-bold tracking-tighter mb-4">Interactive Demo</h2>
            <p className="text-muted-foreground">Experience the project in real-time below.</p>
          </div>
          <div className="rounded-[2.5rem] overflow-hidden border border-primary/20 bg-secondary/10 p-4 md:p-12">
            {renderDemo()}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
