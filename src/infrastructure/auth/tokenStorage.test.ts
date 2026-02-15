import { tokenStorage } from "./tokenStorage";

describe("tokenStorage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("sets and gets token", () => {
    tokenStorage.set("abc");
    expect(tokenStorage.get()).toBe("abc");
  });

  it("clears token", () => {
    tokenStorage.set("abc");
    tokenStorage.clear();
    expect(tokenStorage.get()).toBeNull();
  });
});
