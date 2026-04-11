import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function CalculatorDemo() {
  const [display, setDisplay] = useState("0");
  const [equation, setEquation] = useState("");

  const handleNumber = (num: string) => {
    setDisplay(display === "0" ? num : display + num);
  };

  const handleOperator = (op: string) => {
    setEquation(display + " " + op + " ");
    setDisplay("0");
  };

  const calculate = () => {
    try {
      const result = eval(equation + display);
      setDisplay(String(result));
      setEquation("");
    } catch (e) {
      setDisplay("Error");
    }
  };

  const clear = () => {
    setDisplay("0");
    setEquation("");
  };

  const buttons = [
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "0", "C", "=", "+"
  ];

  return (
    <div className="p-6 max-w-[300px] mx-auto bg-background rounded-2xl border border-border shadow-2xl">
      <div className="bg-secondary/30 p-4 rounded-xl mb-4 text-right overflow-hidden">
        <div className="text-xs text-muted-foreground h-4 mb-1">{equation}</div>
        <div className="text-3xl font-display font-bold truncate">{display}</div>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {buttons.map((btn) => (
          <Button
            key={btn}
            variant={isNaN(Number(btn)) ? "secondary" : "outline"}
            className="h-12 text-lg font-bold rounded-xl"
            onClick={() => {
              if (btn === "C") clear();
              else if (btn === "=") calculate();
              else if (isNaN(Number(btn))) handleOperator(btn);
              else handleNumber(btn);
            }}
          >
            {btn}
          </Button>
        ))}
      </div>
    </div>
  );
}
