import { useTasksStore } from "./tasksStore";

// Mockeamos los use cases (para no tocar red/MSW)
jest.mock("@/application/usecases/tasks/getTasks", () => ({
  getTasksUseCase: jest.fn(),
}));
jest.mock("@/application/usecases/tasks/createTask", () => ({
  createTaskUseCase: jest.fn(),
}));
jest.mock("@/application/usecases/tasks/updateTaskStatus", () => ({
  updateTaskStatusUseCase: jest.fn(),
}));
jest.mock("@/application/usecases/tasks/deleteTask", () => ({
  deleteTaskUseCase: jest.fn(),
}));

import { getTasksUseCase } from "@/application/usecases/tasks/getTasks";
import { createTaskUseCase } from "@/application/usecases/tasks/createTask";
import { updateTaskStatusUseCase } from "@/application/usecases/tasks/updateTaskStatus";
import { deleteTaskUseCase } from "@/application/usecases/tasks/deleteTask";

describe("tasksStore", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Reset del store para que cada test empiece limpio
    useTasksStore.setState({ tasks: [], loading: false, error: null });
  });

  it("fetchTasks: pone loading, carga tasks y luego loading false", async () => {
    (getTasksUseCase as jest.Mock).mockResolvedValue([
      {
        id: "1",
        title: "A",
        description: "B",
        status: "todo",
        createdAt: new Date().toISOString(),
      },
    ]);

    const { fetchTasks } = useTasksStore.getState();

    const promise = fetchTasks(); // loading se setea sincrónicamente
    expect(useTasksStore.getState().loading).toBe(true);

    await promise;

    expect(useTasksStore.getState().loading).toBe(false);
    expect(useTasksStore.getState().error).toBeNull();
    expect(useTasksStore.getState().tasks).toHaveLength(1);
  });

  it("addTask: agrega la tarea creada al inicio de la lista", async () => {
    (createTaskUseCase as jest.Mock).mockResolvedValue({
      id: "new",
      title: "Nueva",
      description: "Desc",
      status: "todo",
      createdAt: new Date().toISOString(),
    });

    const { addTask } = useTasksStore.getState();

    const promise = addTask("Nueva", "Desc");
    expect(useTasksStore.getState().loading).toBe(true);

    await promise;

    expect(useTasksStore.getState().loading).toBe(false);
    expect(useTasksStore.getState().tasks[0].id).toBe("new");
  });

  it("updateStatus: reemplaza la task actualizada en el array", async () => {
    // estado inicial
 useTasksStore.setState({
  tasks: [
    {
      id: "1",
      title: "A",
      description: "B",
      status: "todo",
      createdAt: new Date().toISOString(),
    },
  ],
  loading: false,
  error: null,
});


    (updateTaskStatusUseCase as jest.Mock).mockResolvedValue({
      id: "1",
      title: "A",
      description: "B",
      status: "done",
      createdAt: new Date().toISOString(),
    });

    const { updateStatus } = useTasksStore.getState();

    await updateStatus("1", "done");

    expect(useTasksStore.getState().tasks[0].status).toBe("done");
  });

  it("removeTask: elimina la task del estado", async () => {
    useTasksStore.setState({
  tasks: [
    {
      id: "1",
      title: "A",
      description: "B",
      status: "todo",
      createdAt: new Date().toISOString(),
    },
    {
      id: "2",
      title: "C",
      description: "D",
      status: "todo",
      createdAt: new Date().toISOString(),
    },
  ],
  loading: false,
  error: null,
});


    (deleteTaskUseCase as jest.Mock).mockResolvedValue(undefined);

    const { removeTask } = useTasksStore.getState();

    await removeTask("1");

    expect(useTasksStore.getState().tasks.map((t) => t.id)).toEqual(["2"]);
  });

  it("fetchTasks: guarda error si el use case falla", async () => {
    (getTasksUseCase as jest.Mock).mockRejectedValue(new Error("Boom"));

    await useTasksStore.getState().fetchTasks();

    expect(useTasksStore.getState().loading).toBe(false);
    expect(useTasksStore.getState().error).toBe("Boom");
  });
});
