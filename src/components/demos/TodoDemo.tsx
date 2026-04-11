import { useState } from "react";
import type { FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Trash2, CheckCircle2, Circle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function TodoDemo() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Build a portfolio", completed: true },
    { id: 2, text: "Learn Framer Motion", completed: false },
    { id: 3, text: "Master React 19", completed: false },
  ]);
  const [input, setInput] = useState("");

  const addTodo = (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    setTodos([{ id: Date.now(), text: input, completed: false }, ...todos]);
    setInput("");
  };

  const toggleTodo = (id: number) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  return (
    <div className="p-6 max-w-md mx-auto bg-background rounded-xl border border-border shadow-xl">
      <h3 className="text-xl font-bold mb-4">Task Manager</h3>
      <form onSubmit={addTodo} className="flex gap-2 mb-6">
        <Input 
          value={input} 
          onChange={(e) => setInput(e.target.value)} 
          placeholder="Add a new task..." 
          className="bg-secondary/30"
        />
        <Button type="submit">Add</Button>
      </form>
      <div className="space-y-2">
        <AnimatePresence>
          {todos.map((todo) => (
            <motion.div
              key={todo.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="flex items-center justify-between p-3 rounded-lg bg-secondary/20 border border-border/50 group"
            >
              <div className="flex items-center gap-3 cursor-pointer" onClick={() => toggleTodo(todo.id)}>
                {todo.completed ? (
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                ) : (
                  <Circle className="h-5 w-5 text-muted-foreground" />
                )}
                <span className={todo.completed ? "line-through text-muted-foreground" : ""}>
                  {todo.text}
                </span>
              </div>
              <button 
                onClick={() => deleteTodo(todo.id)}
                className="opacity-0 group-hover:opacity-100 p-1 hover:text-destructive transition-all"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
