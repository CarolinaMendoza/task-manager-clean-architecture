export const TASK_STATUS = ["todo", "in_progress", "done"] as const;
export type TaskStatus = (typeof TASK_STATUS)[number];

export function isTaskStatus(value: string): value is TaskStatus {
  return (TASK_STATUS as readonly string[]).includes(value);
}
