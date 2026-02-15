import type { TasksRepository } from "./types";
import type { Task } from "@/domain/entities/Task";

export async function getTasksUseCase(repo: TasksRepository): Promise<Task[]> {
  return repo.getAll();
}
