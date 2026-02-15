import { TASK_STATUS, isTaskStatus } from "./TaskStatus";

describe("TaskStatus", () => {
  it("TASK_STATUS contains expected values", () => {
    expect(TASK_STATUS).toEqual(["todo", "in_progress", "done"]);
  });

  it("isTaskStatus validates correctly", () => {
    expect(isTaskStatus("todo")).toBe(true);
    expect(isTaskStatus("in_progress")).toBe(true);
    expect(isTaskStatus("done")).toBe(true);
    expect(isTaskStatus("xxx")).toBe(false);
  });
});
