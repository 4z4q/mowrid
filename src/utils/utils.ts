export const getCategoryNameInArabic = (category: string): string => {
  switch (category) {
    case "plumbing":
      return "خدمات السباكة";
    case "cladding":
      return "خدمات الكلادينج";
    case "electricity":
      return "خدمات الكهرباء";
    case "painting":
      return "خدمات الدهان";
    case "maintenance":
      return "الصيانة العامة";
    default:
      return "الخدمات";
  }
};

export const getDiscountPercentage = (
  originalPrice: number,
  discountedPrice: number
) => {
  const discount = originalPrice - discountedPrice;
  return Math.round((discount / originalPrice) * 100);
};

export const formatCurrency = (value: number) =>
  new Intl.NumberFormat("ar-SA", {
    style: "currency",
    currency: "SAR",
    currencyDisplay: "name",
  }).format(value);

export const getCategoryColor = (category: string): string => {
  switch (category) {
    case "plumbing":
      return "bg-blue-500"; // أزرق للسباكة
    case "cladding":
      return "bg-gray-600"; // رمادي للكلادينج (مواد بناء)
    case "electricity":
      return "bg-yellow-500"; // أصفر للكهرباء (برق)
    case "painting":
      return "bg-red-500"; // أحمر للدهان
    case "maintenance":
      return "bg-green-500"; // أخضر للصيانة العامة
    default:
      return "bg-gray-400";
  }
};

export const getShortCategoryName = (category: string): string => {
  switch (category) {
    case "plumbing":
      return "السباكة";
    case "cladding":
      return "الكلادينج";
    case "electricity":
      return "الكهرباء";
    case "painting":
      return "الدهان";
    case "maintenance":
      return "الصيانة";
    default:
      return "الخدمات";
  }
};

export const getChangedFields = (
  original: Record<string, any>,
  updated: Record<string, any>
): string[] => {
  return Object.keys(updated).filter((key) => original[key] !== updated[key]);
};
