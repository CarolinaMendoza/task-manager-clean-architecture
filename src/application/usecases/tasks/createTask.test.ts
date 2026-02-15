import { createTaskUseCase } from "./createTask";
import type { TasksRepository } from "./types";

describe("createTaskUseCase", () => {
  const repoMock: TasksRepository = {
    getAll: jest.fn(),
    create: jest.fn(),
    updateStatus: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(() => jest.clearAllMocks());

  it("creates a task with trimmed values", async () => {
    (repoMock.create as jest.Mock).mockResolvedValue({
      id: "1",
      title: "Hola",
      description: "Desc",
      status: "todo",
      createdAt: new Date().toISOString(),
    });

    const result = await createTaskUseCase(repoMock, { title: " Hola ", description: " Desc " });

    expect(repoMock.create).toHaveBeenCalledWith({ title: "Hola", description: "Desc" });
    expect(result.status).toBe("todo");
  });

  it("throws when title is empty", async () => {
    await expect(createTaskUseCase(repoMock, { title: "   ", description: "x" }))
      .rejects.toThrow("El título es requerido");
  });
});
