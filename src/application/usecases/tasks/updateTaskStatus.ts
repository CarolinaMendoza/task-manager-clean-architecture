import type { TasksRepository, UpdateTaskStatusInput } from "./types";
import type { Task } from "@/domain/entities/Task";

export async function updateTaskStatusUseCase(
  repo: TasksRepository,
  input: UpdateTaskStatusInput
): Promise<Task> {
  if (!input.id) throw new Error("ID requerido");
  return repo.updateStatus(input);
}
