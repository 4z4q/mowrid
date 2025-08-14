import { Skeleton } from "@/components/ui/skeleton";

const Loading = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="container py-[16px]">
        {/* Hero Section */}
        <div className="mb-12">
          <div className="flex justify-center">
            <Skeleton className="w-full  h-[180px] sm:h-[200px] md:h-[250px] lg:h-[280px] rounded-xl shadow" />
          </div>
        </div>

        {/* Trending Reviews Section */}
        <section className="mb-12" id="trending-reviews">
          {/* Page Header */}
          <div className="mb-12 text-center">
            <Skeleton className="h-10 w-48 mx-auto mb-4" /> {/* العنوان */}
            <Skeleton className="h-6 w-80 mx-auto mb-3" /> {/* الوصف */}
            <Skeleton className="h-[3px] w-20 mx-auto rounded-full" />{" "}
            {/* الخط التزييني */}
          </div>

          {/* Services Header */}
          <div className="mb-6 flex items-center justify-between">
            <Skeleton className="h-8 w-32" /> {/* عنوان "الخدمات" */}
            <Skeleton className="h-10 w-36 rounded-md" />{" "}
            {/* زر "جميع الخدمات" */}
          </div>

          {/* Categories Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className=" rounded-xl  overflow-hidden"
              >
                <div className="relative aspect-square sm:aspect-[3/2]">
                  <Skeleton className="h-full w-full" />
                  <div className="absolute bottom-0 w-full p-5">
                    <Skeleton className="h-6 w-48 mb-2" /> {/* العنوان */}
                    <Skeleton className="h-4 w-3/4 mb-4" /> {/* الوصف */}
                    <Skeleton className="h-6 w-32 rounded-full" />{" "}
                    {/* زر "استعرض الخدمات" */}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* What's New Today Section */}
        <section className="mb-12">
          {/* Page Header */}
          <div className="mb-12 text-center">
            <Skeleton className="h-10 w-48 mx-auto mb-4" /> {/* العنوان */}
            <Skeleton className="h-6 w-80 mx-auto mb-3" /> {/* الوصف */}
            <Skeleton className="h-[3px] w-20 mx-auto rounded-full" />{" "}
            {/* الخط التزييني */}
          </div>

          {/* Offers Header */}
          <div className="mb-6 flex items-center justify-between">
            <Skeleton className="h-8 w-32" /> {/* عنوان "عروض اليوم" */}
            <Skeleton className="h-10 w-36 rounded-md" />{" "}
            {/* زر "جميع العروض" */}
          </div>

          {/* Offers Grid */}
          <div className="grid gap-6 md:grid-cols-3">
            {/* Primary Offer */}
            <div className="md:col-span-1">
              <div className="border rounded-[6px] bg-card shadow-sm overflow-hidden">
                <div className="relative aspect-[4/3]">
                  <Skeleton className="h-full w-full" />
                  <Skeleton className="absolute top-2 left-2 h-6 w-20 rounded" />{" "}
                  {/* زر "احجزي الآن" */}
                </div>
                <div className="p-4">
                  <Skeleton className="h-6 w-48 mb-2" /> {/* العنوان */}
                  <Skeleton className="h-4 w-3/4" /> {/* الوصف */}
                </div>
              </div>
            </div>

            {/* Secondary Offers */}
            <div className="flex flex-col gap-4 md:col-span-2">
              {Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={index}
                  className="flex gap-4 rounded-lg border bg-card p-3 shadow-sm"
                >
                  <Skeleton className="h-20 w-20 rounded-md flex-shrink-0" />{" "}
                  {/* الصورة */}
                  <div className="flex flex-col justify-center w-full">
                    <Skeleton className="h-4 w-24 mb-1" /> {/* الفئة */}
                    <Skeleton className="h-5 w-48 mb-1" /> {/* العنوان */}
                    <Skeleton className="h-4 w-32" /> {/* الخصم والتاريخ */}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Loading;
