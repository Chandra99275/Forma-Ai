
import apiClient from "./apiClient.js";
import { API_ENDPOINTS } from "./endpoints.js";

const authApi = {
  // Register a new user
  register: async (data) => {
    try {
      const response = await apiClient.post(
        API_ENDPOINTS.AUTH.REGISTER,
        data
      );

      return response.data;
    } catch (error) {
      console.error(
        "Register API Error:",
        error.response?.data || error.message
      );
      throw error;
    }
  },

  // Signup a new user
  signup: async (data) => {
    try {
      const response = await apiClient.post(
        API_ENDPOINTS.AUTH.SIGNUP,
        data
      );

      return response.data;
    } catch (error) {
      console.error(
        "Signup API Error:",
        error.response?.data || error.message
      );
      throw error;
    }
  },

  // Login existing user
  login: async (data) => {
    try {
      const response = await apiClient.post(
        API_ENDPOINTS.AUTH.LOGIN,
        data
      );

      return response.data;
    } catch (error) {
      console.error(
        "Login API Error:",
        error.response?.data || error.message
      );
      throw error;
    }
  },
};

export default authApi;
