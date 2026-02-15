"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { tokenStorage } from "@/infrastructure/auth/tokenStorage";
import { HttpAuthRepository } from "@/infrastructure/api/authRepository";
import { loginUseCase } from "@/application/usecases/auth/login";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("test@test.com");
  const [password, setPassword] = useState("123456");
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const repo = new HttpAuthRepository();
      const result = await loginUseCase(repo, { email, password });
      tokenStorage.set(result.token);
      router.replace("/tasks");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto flex min-h-screen w-full max-w-md items-center px-4 py-10">
        <div className="w-full rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-slate-900">
                Iniciar sesión
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                Autenticación simulada con JWT.
              </p>
            </div>

            <div className="rounded-2xl bg-slate-900 px-3 py-2 text-xs font-bold text-white">
              Task Manager
            </div>
          </div>

          {/* Alert */}
          {error && (
            <div className="mt-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={onSubmit} className="mt-5 grid gap-4">
            <label className="grid gap-1">
              <span className="text-xs font-semibold text-slate-700">Email</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@email.com"
                className="rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
                autoComplete="email"
              />
            </label>

            <label className="grid gap-1">
              <span className="text-xs font-semibold text-slate-700">Password</span>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 pr-10 text-sm outline-none focus:ring-2 focus:ring-slate-200"
                  autoComplete="current-password"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute inset-y-0 right-2 flex items-center text-slate-500 hover:text-slate-700"
                  aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                >
                  {showPassword ? (
                 
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.8}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 3l18 18M10.58 10.58A3 3 0 0012 15a3 3 0 002.42-4.42M9.88 5.08A10.94 10.94 0 0112 5c5 0 9 7 9 7a17.86 17.86 0 01-3.38 4.38M6.1 6.1A17.94 17.94 0 003 12s4 7 9 7a10.94 10.94 0 004.12-.92"
                      />
                    </svg>
                  ) : (
                   
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.8}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                  )}
                </button>
              </div>
            </label>

            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-slate-800 disabled:opacity-60"
            >
              {loading ? "Ingresando..." : "Ingresar"}
            </button>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-700">
              <p className="font-semibold">Credenciales válidas:</p>
              <p className="mt-1">
                <span className="font-mono">test@test.com</span> /{" "}
                <span className="font-mono">123456</span>
              </p>
            </div>
          </form>

          <p className="mt-5 text-center text-xs text-slate-500">
            API simulada (Next.js) + JWT simulado.
          </p>
        </div>
      </div>
    </main>
  );
}
