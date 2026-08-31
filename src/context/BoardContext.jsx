import { createContext, useContext, useEffect, useState, useCallback } from "react";
import {
  fetchBoards,
  fetchTasks,
  createTask,
  updateTask,
  deleteTask,
} from "../api/taskApi";

const BoardContext = createContext(null);

export const STATUSES = [
  { id: "todo", label: "To do" },
  { id: "in-progress", label: "In progress" },
  { id: "done", label: "Done" },
];

export function BoardProvider({ children }) {
  const [boards, setBoards] = useState([]);
  const [activeBoardId, setActiveBoardId] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load boards once on mount.
  useEffect(() => {
    fetchBoards()
      .then((data) => {
        setBoards(data);
        if (data.length > 0) setActiveBoardId(data[0].id);
      })
      .catch(() =>
        setError(
          "Couldn't reach the API. Run `npm run server` in another terminal."
        )
      );
  }, []);

  // Load tasks whenever the active board changes.
  useEffect(() => {
    if (!activeBoardId) return;
    setLoading(true);
    fetchTasks(activeBoardId)
      .then((data) => {
        setTasks(data);
        setError(null);
      })
      .catch(() =>
        setError(
          "Couldn't reach the API. Run `npm run server` in another terminal."
        )
      )
      .finally(() => setLoading(false));
  }, [activeBoardId]);

  // Optimistically move a task to a new status (used by drag-and-drop).
  const moveTask = useCallback((taskId, newStatus) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t))
    );
    updateTask(taskId, { status: newStatus }).catch(() => {
      setError("Couldn't save that move. It may revert on refresh.");
    });
  }, []);

  const addTask = useCallback(
    async (taskInput) => {
      const optimisticId = `temp-${Date.now()}`;
      const optimisticTask = {
        id: optimisticId,
        boardId: activeBoardId,
        status: "todo",
        createdAt: new Date().toISOString(),
        ...taskInput,
      };
      setTasks((prev) => [...prev, optimisticTask]);
      try {
        const saved = await createTask({
          ...taskInput,
          boardId: activeBoardId,
          status: "todo",
          createdAt: optimisticTask.createdAt,
        });
        setTasks((prev) =>
          prev.map((t) => (t.id === optimisticId ? saved : t))
        );
      } catch {
        setError("Couldn't create the task. Please try again.");
        setTasks((prev) => prev.filter((t) => t.id !== optimisticId));
      }
    },
    [activeBoardId]
  );

  const removeTask = useCallback((taskId) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
    deleteTask(taskId).catch(() => {
      setError("Couldn't delete that task on the server.");
    });
  }, []);

  const activeBoard = boards.find((b) => b.id === activeBoardId) || null;

  return (
    <BoardContext.Provider
      value={{
        boards,
        activeBoard,
        activeBoardId,
        setActiveBoardId,
        tasks,
        loading,
        error,
        setError,
        moveTask,
        addTask,
        removeTask,
      }}
    >
      {children}
    </BoardContext.Provider>
  );
}

export function useBoard() {
  const ctx = useContext(BoardContext);
  if (!ctx) throw new Error("useBoard must be used within a BoardProvider");
  return ctx;
}
