import axiosInstance from "./axiosInstance";

export const signupUser = async (userData) => {
  const response = await axiosInstance.post("/users/signup", userData);
  return response.data;
};

export const loginUser = async (userData) => {
  const response = await axiosInstance.post("/users/login", userData);
  return response.data;
};