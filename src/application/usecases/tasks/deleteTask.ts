import type { TasksRepository } from "./types";

export async function deleteTaskUseCase(
  repo: TasksRepository,
  id: string
): Promise<void> {
  if (!id) throw new Error("ID requerido");
  return repo.remove(id);
}
