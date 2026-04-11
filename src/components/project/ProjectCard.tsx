import { motion } from "motion/react";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink, Github, PlayCircle } from "lucide-react";

interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  link: string;
  github: string;
  caseStudy: {
    problem: string;
    solution: string;
    features: string[];
  };
}

interface ProjectCardProps {
  project: Project;
  index: number;
  onSelectProject: (title: string) => void;
}

export default function ProjectCard({ project, index, onSelectProject }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="h-full"
    >
      <Card className="h-full flex flex-col overflow-hidden bg-background/40 backdrop-blur-md border-white/5 hover:border-primary/40 transition-all duration-500 group shadow-2xl hover:shadow-primary/20">
        <div className="relative aspect-video overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
            onError={(e) => {
              // Fallback to placeholder if local image not found
              (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${project.title}/800/600`;
            }}
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onSelectProject(project.title)}
              className="bg-primary text-primary-foreground px-6 py-3 rounded-full flex items-center gap-2 font-bold shadow-xl shadow-primary/40"
            >
              <PlayCircle className="h-5 w-5" />
              Explore Project
            </motion.button>
          </div>
        </div>
        <CardHeader className="space-y-2">
          <div className="flex flex-wrap gap-2 mb-2">
            {project.tags.slice(0, 3).map((tag: string) => (
              <span key={tag} className="text-[9px] uppercase tracking-widest font-black text-primary bg-primary/10 px-2 py-0.5 rounded-md">
                {tag}
              </span>
            ))}
          </div>
          <CardTitle className="font-display text-2xl group-hover:text-primary transition-colors">{project.title}</CardTitle>
          <CardDescription className="line-clamp-2 text-sm leading-relaxed text-muted-foreground/80">{project.description}</CardDescription>
        </CardHeader>
        <CardFooter className="mt-auto flex justify-between items-center gap-4 pt-6 border-t border-white/5">
          <motion.a
            whileHover={{ x: 3 }}
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors uppercase tracking-widest"
          >
            <Github className="h-4 w-4" />
            Source Code
          </motion.a>
          <motion.button
            whileHover={{ x: -3 }}
            onClick={() => onSelectProject(project.title)}
            className="text-xs font-bold flex items-center gap-2 text-primary hover:text-accent transition-colors uppercase tracking-widest"
          >
            Details
            <ExternalLink className="h-4 w-4" />
          </motion.button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
