import { useState } from "react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2, XCircle, RotateCcw } from "lucide-react";

const QUESTIONS = [
  {
    q: "What does JSX stand for?",
    options: ["JavaScript XML", "Java Syntax Extension", "JSON Syntax XML", "JavaScript X-platform"],
    a: 0
  },
  {
    q: "Which hook is used for side effects in React?",
    options: ["useState", "useContext", "useEffect", "useMemo"],
    a: 2
  },
  {
    q: "What is the default port for Vite?",
    options: ["3000", "5173", "8080", "4200"],
    a: 1
  }
];

export default function QuizDemo() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);

  const handleAnswer = (index: number) => {
    setSelected(index);
    if (index === QUESTIONS[current].a) setScore(score + 1);
    
    setTimeout(() => {
      if (current + 1 < QUESTIONS.length) {
        setCurrent(current + 1);
        setSelected(null);
      } else {
        setShowResult(true);
      }
    }, 1000);
  };

  const reset = () => {
    setCurrent(0);
    setScore(0);
    setShowResult(false);
    setSelected(null);
  };

  if (showResult) {
    return (
      <div className="p-8 text-center bg-background rounded-xl border border-border">
        <h3 className="text-2xl font-bold mb-4">Quiz Complete!</h3>
        <div className="text-5xl font-display font-bold mb-6">
          {score} / {QUESTIONS.length}
        </div>
        <Button onClick={reset} className="rounded-full">
          <RotateCcw className="mr-2 h-4 w-4" /> Try Again
        </Button>
      </div>
    );
  }

  return (
    <div className="p-8 bg-background rounded-xl border border-border max-w-md mx-auto">
      <div className="flex justify-between items-center mb-6">
        <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
          Question {current + 1} of {QUESTIONS.length}
        </span>
        <div className="h-1 w-24 bg-secondary rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary transition-all duration-500" 
            style={{ width: `${((current + 1) / QUESTIONS.length) * 100}%` }}
          />
        </div>
      </div>
      
      <h3 className="text-xl font-bold mb-8">{QUESTIONS[current].q}</h3>
      
      <div className="space-y-3">
        {QUESTIONS[current].options.map((option, i) => (
          <button
            key={i}
            disabled={selected !== null}
            onClick={() => handleAnswer(i)}
            className={`w-full p-4 text-left rounded-xl border transition-all flex items-center justify-between ${
              selected === i 
                ? i === QUESTIONS[current].a ? "bg-green-500/10 border-green-500 text-green-500" : "bg-red-500/10 border-red-500 text-red-500"
                : selected !== null && i === QUESTIONS[current].a ? "bg-green-500/10 border-green-500 text-green-500" : "bg-secondary/50 border-border hover:border-primary/50"
            }`}
          >
            {option}
            {selected === i && (
              i === QUESTIONS[current].a ? <CheckCircle2 className="h-5 w-5" /> : <XCircle className="h-5 w-5" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
