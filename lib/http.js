import axios from "axios";

const instance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_SERVER,
  withCredentials: true,
});

const handleSuccess = (data, status) => {
  return {
    data,
    status,
    error: null,
  };
};

const handleError = (error) => {
  const errorMessage = Array.isArray(error.response?.data?.message)
    ? error.response?.data?.message[0]
    : error.response?.data?.message || error.message;

  return {
    data: null,
    status: error.response?.status || 500,
    error: errorMessage,
  };
};

export const Post = async (url, payload) => {
  try {
    const { data, status } = await instance.post(url, payload);
    return handleSuccess(data, status);
  } catch (error) {
    return handleError(error);
  }
};

export const Get = async (url) => {
  try {
    const { data, status } = await instance.get(url);
    return handleSuccess(data, status);
  } catch (error) {
    return handleError(error);
  }
};

export const Put = async (url, payload = {}) => {
  try {
    const { data, status } = await instance.put(url, payload);
    return handleSuccess(data, status);
  } catch (error) {
    return handleError(error);
  }
};

export const Delete = async (url) => {
  try {
    const { data, status } = await instance.delete(url);
    return handleSuccess(data, status);
  } catch (error) {
    return handleError(error);
  }
};
