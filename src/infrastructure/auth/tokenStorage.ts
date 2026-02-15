const KEY = "task_manager_token";

export const tokenStorage = {
  get(): string | null {
    if (typeof window === "undefined") return null;
    return localStorage.getItem(KEY);
  },
  set(token: string): void {
    if (typeof window === "undefined") return;
    localStorage.setItem(KEY, token);
  },
  clear(): void {
    if (typeof window === "undefined") return;
    localStorage.removeItem(KEY);
  },
};
