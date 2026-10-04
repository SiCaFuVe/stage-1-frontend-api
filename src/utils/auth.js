import { baseUrl, headers, handleServerResponse } from "./api";

const getAuthHeaders = (token) => ({
  ...headers,
  authorization: `Bearer ${token}`,
});
