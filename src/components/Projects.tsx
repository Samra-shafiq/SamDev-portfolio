import { motion } from "motion/react";
import { PROJECTS } from "@/src/constants";
import ProjectCard from "./project/ProjectCard";

interface ProjectsProps {
  onSelectProject: (title: string) => void;
}

export default function Projects({ onSelectProject }: ProjectsProps) {
  return (
    <section id="projects" className="py-24 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-display font-bold tracking-tighter mb-4"
          >
            Selected Projects
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            A collection of my best work, ranging from web applications to creative experiments.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {PROJECTS.map((project, index) => (
            <div key={project.title}>
              <ProjectCard 
                project={project}
                index={index}
                onSelectProject={onSelectProject}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
