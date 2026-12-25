
import apiClient from "./apiClient.js";
import { API_ENDPOINTS } from "./endpoints.js";

const submissionApi = {
  // Save form as draft
  saveDraft: async (formId, answers) => {
    try {
      const response = await apiClient.post(
        API_ENDPOINTS.SUBMISSIONS.DRAFT,
        {
          formId,
          answers,
        }
      );

      return response.data;
    } catch (error) {
      console.error(
        "Save Draft API Error:",
        error.response?.data || error.message
      );

      throw error;
    }
  },

  // Submit completed form
  submitForm: async (formId, answers) => {
    try {
      const response = await apiClient.post(
        API_ENDPOINTS.SUBMISSIONS.SUBMIT,
        {
          formId,
          answers,
        }
      );

      return response.data;
    } catch (error) {
      console.error(
        "Submit Form API Error:",
        error.response?.data || error.message
      );

      throw error;
    }
  },

  // Get all submissions
  getSubmissions: async () => {
    try {
      const response = await apiClient.get(
        API_ENDPOINTS.SUBMISSIONS.LIST
      );

      return response.data;
    } catch (error) {
      console.error(
        "Get Submissions API Error:",
        error.response?.data || error.message
      );

      throw error;
    }
  },
};

export default submissionApi;
