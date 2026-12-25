
import apiClient from "./apiClient.js";
import { API_ENDPOINTS } from "./endpoints.js";

const formApi = {
  // Get form schema by ID
  getFormSchema: async (formId) => {
    try {
      const response = await apiClient.get(
        API_ENDPOINTS.FORMS.BY_ID(formId)
      );

      return response.data;
    } catch (error) {
      console.error(
        "Get Form Schema API Error:",
        error.response?.data || error.message
      );

      throw error;
    }
  },

  // Get dynamically visible fields
  getVisibleFields: async (formId, answers) => {
    try {
      const response = await apiClient.post(
        API_ENDPOINTS.FORMS.VISIBLE_FIELDS,
        {
          formId,
          answers,
        }
      );

      return response.data;
    } catch (error) {
      console.error(
        "Get Visible Fields API Error:",
        error.response?.data || error.message
      );

      throw error;
    }
  },
};

export default formApi;
