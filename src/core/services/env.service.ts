export const env = {
  API_BASE_URL: import.meta.env.VITE_API_URL ?? "http://localhost:3000",
  VITE_TRACK_USER: import.meta.env.VITE_TRACK_USER ?? "http://localhost:3000",
  VITE_TRACK_PASS: import.meta.env.VITE_TRACK_PASS ?? "http://localhost:3000"
};
