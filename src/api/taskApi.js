import axios from "axios";

// Points at json-server (npm run server) which serves db.json as a REST API.
const api = axios.create({
  baseURL: "http://localhost:4000",
});

export async function fetchBoards() {
  const { data } = await api.get("/boards");
  return data;
}

export async function fetchTasks(boardId) {
  const { data } = await api.get("/tasks", { params: { boardId } });
  return data;
}

export async function createTask(task) {
  const { data } = await api.post("/tasks", task);
  return data;
}

export async function updateTask(id, updates) {
  const { data } = await api.patch(`/tasks/${id}`, updates);
  return data;
}

export async function deleteTask(id) {
  await api.delete(`/tasks/${id}`);
  return id;
}
