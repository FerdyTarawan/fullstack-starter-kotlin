import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vite-plus/test"

import { HomePage } from "./index"

vi.mock("@/api/client", () => ({
  $api: {
    useQuery: () => ({
      data: {
        status: "UP",
        service: "server",
        timestamp: "2026-11-29T00:00:00Z",
      },
      isLoading: false,
      isFetching: false,
      isError: false,
      refetch: vi.fn(),
    }),
  },
}))

describe("HomePage", () => {
  it("renders backend status returned by the API", () => {
    const queryClient = new QueryClient()

    render(
      <QueryClientProvider client={queryClient}>
        <HomePage />
      </QueryClientProvider>
    )

    expect(screen.getByText("Backend Status")).toBeInTheDocument()
    expect(screen.getByText("UP")).toBeInTheDocument()
    expect(screen.getByText("server")).toBeInTheDocument()
    expect(screen.getByText("2026-11-29T00:00:00Z")).toBeInTheDocument()
  })
})
