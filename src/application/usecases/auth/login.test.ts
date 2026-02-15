import { loginUseCase } from "./login";
import type { AuthRepository } from "./types";

describe("loginUseCase", () => {
  const repoMock: AuthRepository = {
    login: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("returns token on valid credentials", async () => {
    (repoMock.login as jest.Mock).mockResolvedValue({ token: "fake-token" });

    const result = await loginUseCase(repoMock, {
      email: "test@test.com",
      password: "123456",
    });

    expect(repoMock.login).toHaveBeenCalledWith({
      email: "test@test.com",
      password: "123456",
    });
    expect(result.token).toBe("fake-token");
  });

  it("throws when missing fields", async () => {
    await expect(
      loginUseCase(repoMock, { email: "", password: "" })
    ).rejects.toThrow("Email y password son requeridos");

    expect(repoMock.login).not.toHaveBeenCalled();
  });

  it("bubbles up repository errors", async () => {
    (repoMock.login as jest.Mock).mockRejectedValue(new Error("Credenciales inválidas"));

    await expect(
      loginUseCase(repoMock, { email: "x@x.com", password: "bad" })
    ).rejects.toThrow("Credenciales inválidas");
  });
});
