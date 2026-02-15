import type { TaskStatus } from "@/domain/value-objects/TaskStatus";

export type Task = {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  createdAt: string; 
};
