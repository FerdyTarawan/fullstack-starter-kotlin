import createFetchClient from "openapi-fetch"
import createClient from "openapi-react-query"

import type { paths } from "./schema"

const baseUrl =
  typeof window === "undefined"
    ? process.env.VITE_API_URL || "http://localhost:8080"
    : import.meta.env.VITE_API_URL || ""

export const fetchClient = createFetchClient<paths>({
  baseUrl,
})

export const $api = createClient(fetchClient)
