import { Get } from "./http";

const fetcher = async (endpoint) => {
  const { data, error } = await Get(endpoint);

  if (error) throw new Error(error);

  return data;
};

export default fetcher;
