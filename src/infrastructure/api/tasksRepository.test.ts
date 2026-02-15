import { HttpTasksRepository } from "./tasksRepository";

type FetchMock = jest.Mock<
  Promise<Pick<Response, "ok" | "json">>,
  [RequestInfo | URL, RequestInit?]
>;

function mockFetch(response: Pick<Response, "ok" | "json">) {
  const fetchMock: FetchMock = jest.fn().mockResolvedValue(response);
  Object.defineProperty(globalThis, "fetch", {
    value: fetchMock,
    writable: true,
    configurable: true,
  });
  return fetchMock;
}

describe("HttpTasksRepository", () => {
 afterEach(() => {
  delete (globalThis as { fetch?: unknown }).fetch;
});


  it("getAll returns tasks when ok", async () => {
    mockFetch({
      ok: true,
      json: async () => [{ id: "1" }],
    });

    const repo = new HttpTasksRepository();
    const result = await repo.getAll();

    expect(result).toEqual([{ id: "1" }]);
  });

  it("getAll throws when not ok", async () => {
    mockFetch({
      ok: false,
      json: async () => ({}),
    });

    const repo = new HttpTasksRepository();

    await expect(repo.getAll()).rejects.toThrow("No se pudieron cargar las tareas");
  });

  it("create returns created task when ok", async () => {
    mockFetch({
      ok: true,
      json: async () => ({ id: "new" }),
    });

    const repo = new HttpTasksRepository();
    const result = await repo.create({ title: "t", description: "d" });

    expect(result).toEqual({ id: "new" });
  });

  it("updateStatus returns updated task when ok", async () => {
    mockFetch({
      ok: true,
      json: async () => ({ id: "1", status: "done" }),
    });

    const repo = new HttpTasksRepository();
    const result = await repo.updateStatus({ id: "1", status: "done" });

    expect(result).toEqual({ id: "1", status: "done" });
  });

  it("remove throws when not ok", async () => {
    mockFetch({
      ok: false,
      json: async () => ({}),
    });

    const repo = new HttpTasksRepository();

    await expect(repo.remove("1")).rejects.toThrow("No se pudo eliminar la tarea");
  });
});
