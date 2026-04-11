import { Github, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProjectHeaderProps {
  title: string;
  description: string;
  github: string;
  link: string;
}

export default function ProjectHeader({ title, description, github, link }: ProjectHeaderProps) {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tighter mb-6">
          {title}
        </h1>
        <p className="text-xl text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>

      <div className="flex flex-wrap gap-4">
        <Button asChild className="rounded-full px-8 h-12 font-bold bg-gradient-to-r from-primary to-accent">
          <a href={github} target="_blank" rel="noopener noreferrer">
            <Github className="mr-2 h-5 w-5" />
            View Code
          </a>
        </Button>
        <Button variant="outline" className="rounded-full px-8 h-12 font-bold border-primary/20">
          <a href={link} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="mr-2 h-5 w-5" />
            Live Site
          </a>
        </Button>
      </div>
    </div>
  );
}
