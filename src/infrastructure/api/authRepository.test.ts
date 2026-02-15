import { HttpAuthRepository } from "./authRepository";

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

describe("HttpAuthRepository", () => {
 afterEach(() => {
  delete (globalThis as { fetch?: unknown }).fetch;
});

  it("returns token when response ok", async () => {
    const fetchMock = mockFetch({
      ok: true,
      json: async () => ({ token: "abc" }),
    });

    const repo = new HttpAuthRepository();
    const result = await repo.login({ email: "a@a.com", password: "123" });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(result.token).toBe("abc");
  });

  it("throws when response not ok", async () => {
    mockFetch({
      ok: false,
      json: async () => ({}),
    });

    const repo = new HttpAuthRepository();

    await expect(repo.login({ email: "a@a.com", password: "bad" })).rejects.toThrow(
      "Credenciales inválidas"
    );
  });
});
