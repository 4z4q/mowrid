import { Skeleton } from "@/components/ui/skeleton";

export default function OffersLoading() {
  return (
    <main className="container bg-background py-8">
      {/* Hero Section Skeleton */}
      <section className="mb-8 rounded-lg bg-muted  p-8">
        <div className="mx-auto max-w-3xl text-center">
          <Skeleton className="mx-auto mb-4 h-10 w-3/4 max-w-md" />
          <Skeleton className="mx-auto mb-6 h-6 w-full max-w-lg" />
          <Skeleton className="mx-auto h-8 w-40" />
        </div>
      </section>

      {/* Featured Offers Skeleton */}
      <section className="mb-8">
        <Skeleton className="mb-4 h-8 w-40" />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="overflow-hidden rounded-lg border">
              <Skeleton className="h-48 w-full" />
              <div className="p-4">
                <Skeleton className="mb-2 h-6 w-3/4" />
                <Skeleton className="mb-4 h-4 w-full" />
                <div className="mb-3 flex items-center justify-between">
                  <Skeleton className="h-6 w-20" />
                  <Skeleton className="h-6 w-16" />
                </div>
                <Skeleton className="mb-3 h-10 w-full" />
                <Skeleton className="h-4 w-full" />
              </div>
              <div className="border-t p-4">
                <div className="flex gap-2">
                  <Skeleton className="h-10 w-full" />
                  <Skeleton className="h-10 w-full" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Filter Skeleton */}
      <Skeleton className="mb-6 h-16 w-full rounded-lg" />

      {/* All Offers Skeleton */}
      <section className="mt-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="overflow-hidden rounded-lg border">
              <Skeleton className="h-48 w-full" />
              <div className="p-4">
                <Skeleton className="mb-2 h-6 w-3/4" />
                <Skeleton className="mb-4 h-4 w-full" />
                <div className="mb-3 flex items-center justify-between">
                  <Skeleton className="h-6 w-20" />
                  <Skeleton className="h-6 w-16" />
                </div>
                <Skeleton className="mb-3 h-10 w-full" />
                <Skeleton className="h-4 w-full" />
              </div>
              <div className="border-t p-4">
                <div className="flex gap-2">
                  <Skeleton className="h-10 w-full" />
                  <Skeleton className="h-10 w-full" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
