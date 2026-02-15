import { deleteTaskUseCase } from "./deleteTask";
import type { TasksRepository } from "./types";

describe("deleteTaskUseCase", () => {
  const repoMock: TasksRepository = {
    getAll: jest.fn(),
    create: jest.fn(),
    updateStatus: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(() => jest.clearAllMocks());

  it("calls remove", async () => {
    (repoMock.remove as jest.Mock).mockResolvedValue(undefined);
    await deleteTaskUseCase(repoMock, "1");
    expect(repoMock.remove).toHaveBeenCalledWith("1");
  });

  it("throws when missing id", async () => {
    await expect(deleteTaskUseCase(repoMock, "")).rejects.toThrow("ID requerido");
  });
});
