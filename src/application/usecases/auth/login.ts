import type { LoginDTO } from "@/infrastructure/api/authRepository";

type AuthRepository = {
  login(dto: LoginDTO): Promise<{ token: string }>;
};

export async function loginUseCase(repo: AuthRepository, dto: LoginDTO) {
  const email = dto.email?.trim();
  const password = dto.password?.trim();

  if (!email || !password) {
    throw new Error("Email y password son requeridos");
  }

  return repo.login({ email, password });
}
