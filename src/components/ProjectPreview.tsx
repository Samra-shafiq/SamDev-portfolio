import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TodoDemo from "./demos/TodoDemo";
import PomodoroDemo from "./demos/PomodoroDemo";
import CalculatorDemo from "./demos/CalculatorDemo";
import QuizDemo from "./demos/QuizDemo";
import NetflixDemo from "./demos/NetflixDemo";
import { PROJECTS } from "@/src/constants";
import { CheckCircle2 } from "lucide-react";

interface ProjectPreviewProps {
  isOpen: boolean;
  onClose: () => void;
  projectTitle: string | null;
}

export default function ProjectPreview({ isOpen, onClose, projectTitle }: ProjectPreviewProps) {
  const project = PROJECTS.find(p => p.title === projectTitle);

  const renderDemo = () => {
    switch (projectTitle) {
      case "Todo App":
        return <TodoDemo />;
      case "Pomodoro Timer":
        return <PomodoroDemo />;
      case "Simple Calculator":
        return <CalculatorDemo />;
      case "Quiz App":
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
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto bg-background border-border p-0">
        <div className="p-6 border-b border-border">
          <DialogHeader>
            <DialogTitle className="text-3xl font-display font-bold">{projectTitle}</DialogTitle>
            <DialogDescription className="text-lg">
              {project?.description}
            </DialogDescription>
          </DialogHeader>
        </div>

        <Tabs defaultValue="demo" className="w-full">
          <div className="px-6 py-2 border-b border-border bg-secondary/20">
            <TabsList className="bg-transparent gap-4">
              <TabsTrigger value="demo" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-full px-6">
                Live Demo
              </TabsTrigger>
              <TabsTrigger value="casestudy" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-full px-6">
                Case Study
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="demo" className="p-6 mt-0">
            {renderDemo()}
          </TabsContent>

          <TabsContent value="casestudy" className="p-8 mt-0">
            {project?.caseStudy && (
              <div className="space-y-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="space-y-4">
                    <h4 className="text-xl font-bold text-primary">The Problem</h4>
                    <p className="text-muted-foreground leading-relaxed">
                      {project.caseStudy.problem}
                    </p>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-xl font-bold text-primary">The Solution</h4>
                    <p className="text-muted-foreground leading-relaxed">
                      {project.caseStudy.solution}
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  <h4 className="text-xl font-bold text-primary">Key Features</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {project.caseStudy.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-secondary/30 border border-border/50">
                        <CheckCircle2 className="h-5 w-5 text-green-500" />
                        <span className="font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
