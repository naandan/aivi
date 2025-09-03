"use client";
import { useEffect, useState } from "react";
import TaskCard from "@/components/TaskCard";
import { Button } from "@/components/ui/button";
import { Task } from "@/lib/type";

export default function HomePage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [prompt, setPrompt] = useState("");
  const [suggestions, setSuggestions] = useState<{ title: string }[]>([]);

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/service-worker.js")
        .then(() => console.log("Service Worker registered"))
        .catch(err => console.error("SW registration failed:", err));
    }
  }, []);

  async function fetchTasks() {
    const res = await fetch("/api/tasks");
    const data = await res.json();
    setTasks(data);
  }

  async function addTask(title: string) {
    const res = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title })
    });
    const newTask = await res.json();
    setTasks(prev => [...prev, newTask]);
  }

  async function doneTask(id: string) {
    await fetch("/api/tasks", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id })
    });
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: true } : t));
  }

  async function deleteTask(id: string) {
    await fetch("/api/tasks", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id })
    });
    setTasks(prev => prev.filter(t => t.id !== id));
  }

  async function getAISuggestions() {
    const res = await fetch("/api/ai-suggestions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt })
    });
    const data = await res.json();
    setSuggestions(data.suggestions || []);
  }

  useEffect(() => { fetchTasks(); }, []);

  return (
    <div className="p-4 max-w-md mx-auto sm:max-w-xl">
      {/* Title */}
      <h1 className="text-xl font-bold mb-6 text-center sm:text-2xl">
        Smart To-Do
      </h1>

      {/* Input + Button */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Ask AI for task suggestions..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="border p-3 rounded-lg w-full mb-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <Button onClick={getAISuggestions} className="w-full sm:w-auto">
          Get AI Suggestions
        </Button>
      </div>

      {/* Suggestions */}
      {suggestions.length > 0 && (
        <div className="mb-6">
          <h2 className="font-semibold mb-3 text-sm sm:text-base">
            Suggestions:
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:flex sm:flex-wrap">
            {suggestions.map((s, i) => (
              <Button
                key={i}
                onClick={() => addTask(s.title)}
                className="bg-gray-600 text-white rounded-full px-3 py-2 text-xs sm:text-sm truncate"
              >
                {s.title}
              </Button>
            ))}
          </div>
        </div>
      )}

      {/* Task List */}
      <div className="space-y-3">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onDone={doneTask}
            onDelete={deleteTask}
          />
        ))}
      </div>
    </div>
  )

}
