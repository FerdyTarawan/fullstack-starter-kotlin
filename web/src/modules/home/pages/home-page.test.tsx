import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vite-plus/test"

import { HomePage } from "./home-page"

vi.mock("@/api/generated/sdk.gen", () => ({
  health: vi.fn().mockResolvedValue({
    data: {
      status: "UP",
      service: "server",
      timestamp: "2026-11-29T00:00:00Z",
    },
  }),
}))

describe("HomePage", () => {
  it("renders backend status returned by the API", async () => {
    const queryClient = new QueryClient({
      defaultOptions: {
        queries: {
          retry: false,
        },
      },
    })

    render(
      <QueryClientProvider client={queryClient}>
        <HomePage />
      </QueryClientProvider>
    )

    expect(screen.getByText("Backend Status")).toBeInTheDocument()
    expect(await screen.findByText("UP")).toBeInTheDocument()
    expect(screen.getByText("server")).toBeInTheDocument()
    expect(screen.getByText("2026-11-29T00:00:00Z")).toBeInTheDocument()
  })
})
