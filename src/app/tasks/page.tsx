"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { tokenStorage } from "@/infrastructure/auth/tokenStorage";
import { useTasksStore } from "@/store/tasksStore";
import type { TaskStatus } from "@/domain/value-objects/TaskStatus";

const statusLabel: Record<TaskStatus, string> = {
  todo: "Por hacer",
  in_progress: "En progreso",
  done: "Completada",
};

function statusBadgeClasses(status: TaskStatus) {
  switch (status) {
    case "todo":
      return "bg-slate-100 text-slate-700 ring-slate-200";
    case "in_progress":
      return "bg-amber-100 text-amber-800 ring-amber-200";
    case "done":
      return "bg-emerald-100 text-emerald-800 ring-emerald-200";
  }
}

export default function TasksPage() {
  const router = useRouter();
  const { tasks, loading, error, fetchTasks, addTask, updateStatus, removeTask } =
    useTasksStore();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // Guard simple (sin setState, sin warnings)
  const token = tokenStorage.get();
  useEffect(() => {
    if (!token) router.replace("/login");
  }, [token, router]);

  useEffect(() => {
    if (token) fetchTasks();
  }, [token, fetchTasks]);

  const canSubmit = useMemo(
    () => title.trim().length > 0 && description.trim().length > 0 && !loading,
    [title, description, loading]
  );

  if (!token) return null;

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto w-full max-w-5xl px-4 py-6">
        {/* Header */}
        <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
              Gestión de Tareas
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              CRUD con mocks (MSW), estado global (Zustand) y arquitectura limpia.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => fetchTasks()}
              disabled={loading}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 disabled:opacity-60"
            >
              {loading ? "Actualizando..." : "Refrescar"}
            </button>

            <button
              type="button"
              onClick={() => {
                tokenStorage.clear();
                router.replace("/login");
              }}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50"
            >
              Cerrar sesión
            </button>
          </div>
        </header>

        {/* Alerts */}
        {error && (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            {error}
          </div>
        )}

        {/* Grid */}
        <div className="mt-6 grid gap-6 lg:grid-cols-[380px_1fr]">
          {/* Create */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <h2 className="text-base font-bold text-slate-900">Crear tarea</h2>
            <p className="mt-1 text-sm text-slate-600">
              Completa título y descripción.
            </p>

            <form
              className="mt-4 grid gap-3"
              onSubmit={(e) => {
                e.preventDefault();
                if (!canSubmit) return;
                addTask(title, description);
                setTitle("");
                setDescription("");
              }}
            >
              <label className="grid gap-1">
                <span className="text-xs font-semibold text-slate-700">Título</span>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ej: Revisar PRs"
                  className="rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
                />
              </label>

              <label className="grid gap-1">
                <span className="text-xs font-semibold text-slate-700">
                  Descripción
                </span>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Ej: Revisar y comentar cambios pendientes"
                  rows={4}
                  className="resize-none rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
                />
              </label>

              <button
                type="submit"
                disabled={!canSubmit}
                className="mt-1 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-slate-800 disabled:opacity-50"
              >
                {loading ? "Guardando..." : "Crear"}
              </button>

              <p className="text-xs text-slate-500">
                Tip: el estado inicial será <strong>Por hacer</strong>.
              </p>
            </form>
          </section>

          {/* List */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-base font-bold text-slate-900">Lista de tareas</h2>
              <span className="text-xs text-slate-500">
                Total: <strong>{tasks.length}</strong>
              </span>
            </div>

            {loading && tasks.length === 0 && (
              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
                Cargando tareas...
              </div>
            )}

            {!loading && tasks.length === 0 && (
              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
                No hay tareas aún. Crea una para comenzar.
              </div>
            )}

            <div className="mt-4 grid gap-3">
              {tasks.map((t) => (
                <article
                  key={t.id}
                  className="rounded-2xl border border-slate-200 p-4"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="truncate text-sm font-extrabold text-slate-900">
                          {t.title}
                        </h3>
                        <span
                          className={[
                            "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1",
                            statusBadgeClasses(t.status),
                          ].join(" ")}
                        >
                          {statusLabel[t.status]}
                        </span>
                      </div>

                      <p className="mt-2 text-sm text-slate-700">{t.description}</p>
                      <p className="mt-2 text-xs text-slate-500">
                        Creada: {new Date(t.createdAt).toISOString().slice(0, 19).replace("T", " ")}

                      </p>
                    </div>

                    <div className="flex w-full flex-col gap-2 sm:w-52">
                      <label className="grid gap-1">
                        <span className="text-xs font-semibold text-slate-700">
                          Estado
                        </span>
                        <select
                          value={t.status}
                          disabled={loading}
                          onChange={(e) =>
                            updateStatus(t.id, e.target.value as TaskStatus)
                          }
                          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200 disabled:opacity-60"
                        >
                          <option value="todo">Por hacer</option>
                          <option value="in_progress">En progreso</option>
                          <option value="done">Completada</option>
                        </select>
                      </label>

                      <button
                        type="button"
                        disabled={loading}
                        onClick={() => {
                          if (confirm("¿Eliminar tarea?")) removeTask(t.id);
                        }}
                        className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 disabled:opacity-60"
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
