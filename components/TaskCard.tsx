"use client";
import { Button } from "@/components/ui/button";
import { Task } from "@/lib/type";

export default function TaskCard({ task, onDone, onDelete }: { task: Task; onDone: (id: string) => void; onDelete: (id: string) => void; }) {
  return (
    <div className="p-4 border rounded-md flex justify-between items-center shadow-sm">
      <div>
        <h3 className={task.done ? "line-through text-gray-400" : "font-semibold"}>
          {task.title}
        </h3>
      </div>
      <div className="flex gap-2">
        {!task.done && <Button size="sm" onClick={() => onDone(task.id)}>Done</Button>}
        <Button size="sm" variant="destructive" onClick={() => onDelete(task.id)}>Delete</Button>
      </div>
    </div>
  );
}
