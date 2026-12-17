import api from "./axios";

export const createFeedback = async (feedback) =>
  (await api.post("/feedback", feedback)).data;

export const listFeedback = async (filters = {}) => {
  const params = new URLSearchParams(filters);
  return (await api.get(`/feedback${params.toString() ? `?${params}` : ""}`))
    .data;
};

export const getFeedback = async (id) =>
  (await api.get(`/feedback/${id}`)).data;

export const updateFeedback = async (id, updates) =>
  (await api.put(`/feedback/${id}`, updates)).data;

export const deleteFeedback = async (id) =>
  (await api.delete(`/feedback/${id}`)).data;
