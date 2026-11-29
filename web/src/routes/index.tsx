import { useQuery } from "@tanstack/react-query"
import { createFileRoute } from "@tanstack/react-router"

import { healthOptions } from "@/api/generated/@tanstack/react-query.gen"
import { Button } from "@/components/ui/button"

export const Route = createFileRoute("/")({ component: HomePage })

export function HomePage() {
  const { data, isLoading, isFetching, isError, refetch } =
    useQuery(healthOptions())

  return (
    <main className="mx-auto flex min-h-svh max-w-2xl flex-col justify-center p-6">
      <section className="rounded-xl border bg-card p-6 text-card-foreground shadow-xs">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
              Fullstack Kotlin + React Template
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight">
              Backend Status
            </h1>
          </div>
          <Button
            variant="outline"
            size="sm"
            isDisabled={isFetching}
            onPress={() => void refetch()}
          >
            {isFetching ? "Checking..." : "Refresh"}
          </Button>
        </div>

        <div className="mt-6 rounded-lg border bg-muted/40 p-4">
          {isLoading ? (
            <p className="text-sm text-muted-foreground">
              Connecting to Spring Boot backend...
            </p>
          ) : isError ? (
            <div className="space-y-1">
              <p className="text-sm font-medium text-destructive">
                Backend unreachable
              </p>
              <p className="text-xs text-muted-foreground">
                Start the server with{" "}
                <code className="font-mono">mise run server:dev</code> and try
                again.
              </p>
            </div>
          ) : data ? (
            <dl className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-xs text-muted-foreground">Status</dt>
                <dd className="mt-0.5 font-semibold text-emerald-600 dark:text-emerald-400">
                  {data.status}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Service</dt>
                <dd className="mt-0.5 font-mono">{data.service}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Timestamp</dt>
                <dd className="mt-0.5 font-mono text-xs">{data.timestamp}</dd>
              </div>
            </dl>
          ) : null}
        </div>
      </section>
    </main>
  )
}
