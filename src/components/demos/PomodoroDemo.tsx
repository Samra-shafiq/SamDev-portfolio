import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Play, Pause, RotateCcw } from "lucide-react";

export default function PomodoroDemo() {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval: any = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const toggleTimer = () => setIsActive(!isActive);
  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(25 * 60);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="p-12 text-center bg-background rounded-xl border border-border shadow-xl">
      <div className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-4">Focus Session</div>
      <div className="text-7xl font-display font-bold mb-8 tabular-nums">
        {formatTime(timeLeft)}
      </div>
      <div className="flex justify-center gap-4">
        <Button 
          size="lg" 
          onClick={toggleTimer} 
          className="rounded-full w-16 h-16 p-0"
        >
          {isActive ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6 ml-1" />}
        </Button>
        <Button 
          variant="outline" 
          size="lg" 
          onClick={resetTimer} 
          className="rounded-full w-16 h-16 p-0"
        >
          <RotateCcw className="h-6 w-6" />
        </Button>
      </div>
    </div>
  );
}
