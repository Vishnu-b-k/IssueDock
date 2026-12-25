import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api/v1",
  headers: { "Content-Type": "application/json" },
  timeout: 10000,
});

const messageFrom = (error) => {
  const response = error.response?.data;
  if (response?.errors) {
    const fields = Object.values(response.errors).join(" ");
    if (fields) return fields;
  }
  if (response?.message) return response.message;
  if (error.code === "ECONNABORTED") return "The request took too long. Please try again.";
  if (!error.response) return "Could not reach the IssueDock API. Check that the backend is running.";
  return "Something went wrong. Please try again.";
};

const request = async (operation) => {
  try {
    return await operation();
  } catch (error) {
    throw new Error(messageFrom(error), { cause: error });
  }
};

export const issuesApi = {
  async list() {
    const response = await request(() => api.get("/issues"));
    return Array.isArray(response.data?.data) ? response.data.data : [];
  },
  async create(issue) {
    const response = await request(() => api.post("/issues", issue));
    return response.data.data;
  },
  async update(id, issue) {
    const response = await request(() => api.patch(`/issues/${id}`, issue));
    return response.data.data;
  },
  async remove(id) {
    return request(() => api.delete(`/issues/${id}`));
  },
};
