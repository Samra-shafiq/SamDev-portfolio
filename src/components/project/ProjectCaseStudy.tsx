import { CheckCircle2 } from "lucide-react";

interface ProjectCaseStudyProps {
  problem?: string;
  solution?: string;
  features?: string[];
  image: string;
  title: string;
}

export default function ProjectCaseStudy({ problem, solution, features, image, title }: ProjectCaseStudyProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
      <div className="space-y-12">
        <div className="space-y-4">
          <h3 className="text-2xl font-display font-bold text-primary">The Problem</h3>
          <p className="text-muted-foreground leading-relaxed text-lg">
            {problem}
          </p>
        </div>
        <div className="space-y-4">
          <h3 className="text-2xl font-display font-bold text-accent">The Solution</h3>
          <p className="text-muted-foreground leading-relaxed text-lg">
            {solution}
          </p>
        </div>
      </div>

      <div className="space-y-12">
        <div className="rounded-[2.5rem] overflow-hidden border border-primary/20 shadow-2xl shadow-primary/10">
          <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${title}/1200/800`;
            }}
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="space-y-6">
          <h3 className="text-2xl font-display font-bold">Key Features</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features?.map((feature, i) => (
              <div key={i} className="flex items-center gap-3 p-5 rounded-2xl bg-secondary/30 border border-border/50 backdrop-blur-sm">
                <CheckCircle2 className="h-6 w-6 text-primary" />
                <span className="font-bold">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
