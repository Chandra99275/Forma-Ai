
import apiClient from "./apiClient.js";
import { API_ENDPOINTS } from "./endpoints.js";

const aiApi = {
  prefillForm: async (description) => {
    try {
      const response = await apiClient.post(
        API_ENDPOINTS.AI.PREFILL,
        { description }
      );

      return response.data;
    } catch (error) {
      console.error(
        "AI Prefill API Error:",
        error.response?.data || error.message
      );

      throw error;
    }
  },
};

export default aiApi;
