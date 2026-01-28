import axiosInstance from "./axiosInstance";

export const getComments = (productId, limit = 10) => {
  return axiosInstance.get(`/products/${productId}/comments`, {
    params: { limit },
  });
};

export const createComment = (productId, content) => {
  return axiosInstance.post(`/articles/${productId}/comments`, {
    content,
  });
};
