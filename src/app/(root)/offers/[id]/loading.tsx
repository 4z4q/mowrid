import { Skeleton } from "@/components/ui/skeleton";

export default function OfferDetailsLoading() {
  return (
    <main className="container bg-background py-8">
      {/* Breadcrumbs Skeleton */}
      <Skeleton className="mb-6 h-6 w-64" />

      <div className="grid gap-8 md:grid-cols-3">
        {/* Main Content Skeleton */}
        <div className="md:col-span-2">
          <div className="mb-6 flex items-center justify-between">
            <Skeleton className="h-9 w-32" />
            <Skeleton className="h-9 w-9" />
          </div>

          <Skeleton className="mb-6 h-[400px] w-full rounded-lg" />

          <Skeleton className="mb-4 h-10 w-3/4" />

          <div className="mb-6 flex flex-wrap gap-4">
            <Skeleton className="h-6 w-24" />
            <Skeleton className="h-6 w-40" />
            <Skeleton className="h-6 w-20" />
          </div>

          <div className="mb-8 space-y-4">
            <Skeleton className="h-8 w-40" />
            <Skeleton className="h-24 w-full" />

            <div className="mt-6 rounded-lg border p-4">
              <Skeleton className="mb-2 h-6 w-48" />
              <Skeleton className="mb-4 h-16 w-full" />
              <div className="flex flex-wrap gap-2">
                {[1, 2, 3, 4].map((i) => (
                  <Skeleton key={i} className="h-6 w-20" />
                ))}
              </div>
              <div className="mt-4">
                <Skeleton className="h-10 w-40" />
              </div>
            </div>

            <div className="mt-6">
              <Skeleton className="mb-2 h-6 w-48" />
              <div className="space-y-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Skeleton key={i} className="h-5 w-full" />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Skeleton */}
        <div className="md:col-span-1">
          <div className="rounded-lg border p-6">
            <div className="mb-4 space-y-2">
              <div className="flex items-center justify-between">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-6 w-20" />
              </div>
              <div className="flex items-center justify-between">
                <Skeleton className="h-5 w-32" />
                <Skeleton className="h-8 w-24" />
              </div>
              <div className="flex items-center justify-between">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-5 w-16" />
              </div>
            </div>

            <Skeleton className="my-4 h-[1px] w-full" />

            <div className="mb-6">
              <Skeleton className="h-5 w-full" />

              <div className="mt-4">
                <Skeleton className="h-4 w-20" />
                <div className="mt-1 flex items-center gap-2">
                  <Skeleton className="h-10 flex-1" />
                  <Skeleton className="h-10 w-10" />
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
