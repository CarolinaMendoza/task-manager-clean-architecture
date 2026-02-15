import type { TasksRepository, CreateTaskInput, UpdateTaskStatusInput } from "@/application/usecases/tasks/types";
import type { Task } from "@/domain/entities/Task";

function buildUrl(path: string) {
  if (typeof window !== "undefined") return path;
  return new URL(path, "http://localhost").toString();
}

export class HttpTasksRepository implements TasksRepository {
  async getAll(): Promise<Task[]> {
    const res = await fetch(buildUrl("/api/tasks"));
    if (!res.ok) throw new Error("No se pudieron cargar las tareas");
    return res.json();
  }

  async create(input: CreateTaskInput): Promise<Task> {
    const res = await fetch(buildUrl("/api/tasks"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
    if (!res.ok) throw new Error("No se pudo crear la tarea");
    return res.json();
  }

  async updateStatus(input: UpdateTaskStatusInput): Promise<Task> {
    const res = await fetch(buildUrl(`/api/tasks/${input.id}`), {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: input.status }),
    });
    if (!res.ok) throw new Error("No se pudo actualizar la tarea");
    return res.json();
  }

  async remove(id: string): Promise<void> {
    const res = await fetch(buildUrl(`/api/tasks/${id}`), { method: "DELETE" });
    if (!res.ok) throw new Error("No se pudo eliminar la tarea");
  }
}
