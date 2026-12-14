import api from "./api";
import type { AspirationPayload } from "../types/aspiration";

export const submitAspiration = async (payload: AspirationPayload) => {
  const response = await api.post("/aspirations", payload);

  return response.data;
};
