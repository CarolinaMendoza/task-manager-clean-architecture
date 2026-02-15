import type { TasksRepository, CreateTaskInput } from "./types";
import type { Task } from "@/domain/entities/Task";

export async function createTaskUseCase(
  repo: TasksRepository,
  input: CreateTaskInput
): Promise<Task> {
  if (!input.title.trim()) throw new Error("El título es requerido");
  if (!input.description.trim()) throw new Error("La descripción es requerida");

  return repo.create({
    title: input.title.trim(),
    description: input.description.trim(),
  });
}
