import axiosInstance from "./axiosInstance";

export const getProductDetail = (productId) => {
  return axiosInstance.get(`/products/${productId}`);
};
