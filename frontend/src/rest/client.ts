import axios from "axios";

const baseURL = import.meta.env.VITE_API_URL;

if (!baseURL) {
  throw new Error("VITE_API_URL is not defined. Please set it in your environment variables.");
}

export const api = axios.create({
  baseURL,
  headers: { "Content-Type": "application/json" },
});

export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const detail = error.response?.data?.detail;
    if (typeof detail === "string") return detail;
    if (Array.isArray(detail)) {
      // Safely extract messages from FastAPI validation errors
      const messages = detail
        .map((item) => (item && typeof item === "object" && "msg" in item ? String(item.msg) : null))
        .filter(Boolean);
      if (messages.length > 0) return messages.join(", ");
    }
  }
  return "Something went wrong. Try again.";
}
