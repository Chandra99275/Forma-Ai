
import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "https://forma-ai-2.onrender.com/api";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 60000,
});

// Attach JWT token to every request.
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Handle API errors.
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error(
      "API Request Failed:",
      error.response?.data || error.message
    );

    return Promise.reject(error);
  }
);

export default apiClient;
