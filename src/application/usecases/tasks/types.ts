import type { Task } from "@/domain/entities/Task";
import type { TaskStatus } from "@/domain/value-objects/TaskStatus";

export type CreateTaskInput = {
  title: string;
  description: string;
};

export type UpdateTaskStatusInput = {
  id: string;
  status: TaskStatus;
};

export interface TasksRepository {
  getAll(): Promise<Task[]>;
  create(input: CreateTaskInput): Promise<Task>;
  updateStatus(input: UpdateTaskStatusInput): Promise<Task>;
  remove(id: string): Promise<void>;
}
