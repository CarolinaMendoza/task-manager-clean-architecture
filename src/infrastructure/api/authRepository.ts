export type LoginDTO = { email: string; password: string };
export type LoginResult = { token: string };

export class HttpAuthRepository {
  async login(dto: LoginDTO): Promise<LoginResult> {
    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dto),
    });

    if (!res.ok) throw new Error("Credenciales inválidas");

    const data = (await res.json()) as { token?: string };
    if (!data.token) throw new Error("Respuesta inválida del servidor");

    return { token: data.token };
  }
}
