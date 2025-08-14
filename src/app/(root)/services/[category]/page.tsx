import { notFound } from "next/navigation";

import { allowedCategories, services } from "@/constants/services-data";
import { getCategoryNameInArabic } from "@/utils/utils";
import { ProductsAndFilter } from "@/components/website/services-component/products-filter";

export async function generateMetadata({
  params,
}: {
  params: { category: string };
}) {
  const { category } = await params;

  // Validate category
  if (!allowedCategories.some((cat) => cat.category === category)) {
    return {
      title: "فئة غير موجودة - خدمات المناسبات",
      description: "الفئة المطلوبة غير متوفرة",
    };
  }

  const arabicCategoryName = getCategoryNameInArabic(category);

  return {
    title: `${arabicCategoryName} - خدمات المناسبات`,
    description: `تصفح خدمات ${arabicCategoryName} لمناسباتك الخاصة`,
    keywords: [
      arabicCategoryName,
      "خدمات مناسبات",
      "حجز خدمات",
      "قاعة السلطان",
      "قاعة الزين ",
      "قاعة قصر غمدان",
    ],
    openGraph: {
      title: `${arabicCategoryName} - خدمات المناسبات`,
      description: `تصفح خدمات ${arabicCategoryName} لمناسباتك الخاصة`,
      url: `https://booking-halls.vercel.app/services/${category}`,
      type: "website",
    },
  };
}

export default async function categoryServicesPage({
  params,
}: {
  params: { category: string };
}) {
  // Extract the category parameter
  const { category } = await params;

  if (!allowedCategories.some((cat) => cat.category === category)) {
    notFound();
  }

  // const service = await getServicesByCategory(category);
  const service = services.filter((s) => s.category === category);
  if (!service || service.length === 0) {
    notFound();
  }

  const arabicCategoryName = getCategoryNameInArabic(category);

  return (
    <div className="min-h-screen bg-background">
      <div className="container  py-6 md:py-8">
        {/* Page Header */}
        <div className="mb-8 text-right">
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
            {arabicCategoryName}
          </h1>
          <p className="mt-2 text-muted-foreground">
            اختر من بين أفضل خدمات {arabicCategoryName} لمناسبتك الخاصة
          </p>
        </div>

        {/* Filters and Search */}
        <ProductsAndFilter
          filteredServices={service}
          arabicCategoryName={arabicCategoryName}
          category={category}
        />
      </div>
    </div>
  );
}
