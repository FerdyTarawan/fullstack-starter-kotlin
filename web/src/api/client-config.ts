import type { CreateClientConfig } from "./generated/client.gen"

export const createClientConfig: CreateClientConfig = (config) => ({
  ...config,
  baseUrl:
    typeof window === "undefined"
      ? process.env.VITE_API_URL || "http://localhost:8080"
      : import.meta.env.VITE_API_URL || "",
})
