import { create } from "zustand";
import type { Task } from "@/domain/entities/Task";
import type { TaskStatus } from "@/domain/value-objects/TaskStatus";
import { HttpTasksRepository } from "@/infrastructure/api/tasksRepository";
import { getTasksUseCase } from "@/application/usecases/tasks/getTasks";
import { createTaskUseCase } from "@/application/usecases/tasks/createTask";
import { updateTaskStatusUseCase } from "@/application/usecases/tasks/updateTaskStatus";
import { deleteTaskUseCase } from "@/application/usecases/tasks/deleteTask";

type State = {
  tasks: Task[];
  loading: boolean;
  error: string | null;

  fetchTasks: () => Promise<void>;
  addTask: (title: string, description: string) => Promise<void>;
  updateStatus: (id: string, status: TaskStatus) => Promise<void>;
  removeTask: (id: string) => Promise<void>;
};

const repo = new HttpTasksRepository();

export const useTasksStore = create<State>((set, get) => ({
  tasks: [],
  loading: false,
  error: null,

  fetchTasks: async () => {
    set({ loading: true, error: null });
    try {
      const tasks = await getTasksUseCase(repo);
      set({ tasks });
    } catch (e) {
      set({ error: e instanceof Error ? e.message : "Error" });
    } finally {
      set({ loading: false });
    }
  },

  addTask: async (title, description) => {
    set({ loading: true, error: null });
    try {
      const created = await createTaskUseCase(repo, { title, description });
      set({ tasks: [created, ...get().tasks] });
    } catch (e) {
      set({ error: e instanceof Error ? e.message : "Error" });
    } finally {
      set({ loading: false });
    }
  },

  updateStatus: async (id, status) => {
    set({ loading: true, error: null });
    try {
      const updated = await updateTaskStatusUseCase(repo, { id, status });
      set({
        tasks: get().tasks.map((t) => (t.id === id ? updated : t)),
      });
    } catch (e) {
      set({ error: e instanceof Error ? e.message : "Error" });
    } finally {
      set({ loading: false });
    }
  },

  removeTask: async (id) => {
    set({ loading: true, error: null });
    try {
      await deleteTaskUseCase(repo, id);
      set({ tasks: get().tasks.filter((t) => t.id !== id) });
    } catch (e) {
      set({ error: e instanceof Error ? e.message : "Error" });
    } finally {
      set({ loading: false });
    }
  },
}));
