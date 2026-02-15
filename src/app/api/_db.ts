import type { Task } from "@/domain/entities/Task";

function nowIso() {
  return new Date().toISOString();
}

function uid() {
  return Math.random().toString(36).slice(2, 10);
}


let tasksDb: Task[] = [
  {
    id: "t1",
    title: "Preparar reto",
    description: "Armar base con Next + Testing",
    status: "in_progress",
    createdAt: nowIso(),
  },
  {
    id: "t2",
    title: "Implementar CRUD",
    description: "Listar, crear, actualizar estado y eliminar tareas",
    status: "todo",
    createdAt: nowIso(),
  },
];

export const db = {
  list() {
    return tasksDb;
  },
  create(input: { title: string; description: string }): Task {
    const newTask: Task = {
      id: uid(),
      title: input.title.trim(),
      description: input.description.trim(),
      status: "todo",
      createdAt: nowIso(),
    };
    tasksDb = [newTask, ...tasksDb];
    return newTask;
  },
  updateStatus(id: string, status: Task["status"]): Task | null {
    const idx = tasksDb.findIndex((t) => t.id === id);
    if (idx === -1) return null;
    tasksDb[idx] = { ...tasksDb[idx], status };
    return tasksDb[idx];
  },
  remove(id: string): boolean {
    const exists = tasksDb.some((t) => t.id === id);
    if (!exists) return false;
    tasksDb = tasksDb.filter((t) => t.id !== id);
    return true;
  },
};
