import { updateTaskStatusUseCase } from "./updateTaskStatus";
import type { TasksRepository } from "./types";
import type { Task } from "@/domain/entities/Task";

describe("updateTaskStatusUseCase", () => {
  const repoMock: TasksRepository = {
    getAll: jest.fn(),
    create: jest.fn(),
    updateStatus: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("updates task status", async () => {
    const updatedTask: Task = {
      id: "1",
      title: "Test",
      description: "Desc",
      status: "done",
      createdAt: new Date().toISOString(),
    };

    (repoMock.updateStatus as jest.Mock).mockResolvedValue(updatedTask);

    const result = await updateTaskStatusUseCase(repoMock, {
      id: "1",
      status: "done",
    });

    expect(repoMock.updateStatus).toHaveBeenCalledWith({
      id: "1",
      status: "done",
    });

    expect(result.status).toBe("done");
  });

  it("throws when id is missing", async () => {
    await expect(
      updateTaskStatusUseCase(repoMock, {
        id: "",
        status: "done",
      })
    ).rejects.toThrow("ID requerido");
  });
});
