import { apiTokenCheck } from "./useApi";

export async function getUser() {
  const token = localStorage.getItem("token");

  if (!token) {
    return null;
  }

  try {
    const user = await apiTokenCheck(token);
    return user;
  } catch (error) {
    console.error("Token check failed:", error);
    localStorage.removeItem("token");
    return null;
  }
}
