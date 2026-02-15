import { getTasksUseCase } from "./getTasks";
import type { TasksRepository } from "./types";
import type { Task } from "@/domain/entities/Task";

describe("getTasksUseCase", () => {
  const repoMock: TasksRepository = {
    getAll: jest.fn(),
    create: jest.fn(),
    updateStatus: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("returns tasks from repository", async () => {
    const fakeTasks: Task[] = [
      {
        id: "1",
        title: "Test",
        description: "Desc",
        status: "todo",
        createdAt: new Date().toISOString(),
      },
    ];

    (repoMock.getAll as jest.Mock).mockResolvedValue(fakeTasks);

    const result = await getTasksUseCase(repoMock);

    expect(repoMock.getAll).toHaveBeenCalledTimes(1);
    expect(result).toEqual(fakeTasks);
  });
});
