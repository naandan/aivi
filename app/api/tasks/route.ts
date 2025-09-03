import { NextResponse } from "next/server";
import { getTasks, setTasks } from "@/lib/kv";
import { Task } from "@/lib/type";

const USER_ID = "default"; // simplifikasi, bisa pakai auth nanti

export async function GET() {
  const tasks = await getTasks(USER_ID);
  return NextResponse.json(tasks);
}

export async function POST(req: Request) {
  const data = await req.json();
  const tasks = await getTasks(USER_ID);
  const newTask = { id: Date.now(), title: data.title, done: false };
  tasks.push(newTask);
  await setTasks(USER_ID, tasks);
  return NextResponse.json(newTask);
}

export async function PATCH(req: Request) {
  const { id } = await req.json();
  const tasks: Task[] = await getTasks(USER_ID);
  const updatedTasks = tasks.map(t => t.id === id ? { ...t, done: true } : t);
  await setTasks(USER_ID, updatedTasks);
  return NextResponse.json({ success: true });
}

export async function DELETE(req: Request) {
  const { id } = await req.json();
  const tasks: Task[] = await getTasks(USER_ID);
  const updatedTasks = tasks.filter(t => t.id !== id);
  await setTasks(USER_ID, updatedTasks);
  return NextResponse.json({ success: true });
}
