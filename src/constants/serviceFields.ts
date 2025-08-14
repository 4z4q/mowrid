import {
  getServiceAmenities,
  getServiceCategories,
} from "@/database/actions/service-actions";
import { serviceSchema } from "@/lib/validation";

/**
 * دالة لتحميل الخيارات الديناميكية من قاعدة البيانات
 * مثل تصنيفات الخدمات
 */
export async function loadFieldOptions() {
  const categories = await getServiceCategories();
  const amenities = await getServiceAmenities();
  // console.log("categories", categories);
  // console.log("amenities", amenities);
  return {
    category_id: categories.map((c) => ({ value: c.id, label: c.type })),
    amenities: amenities.map((a) => ({ value: a.id, label: a.name })),
    // availability: [], // القيمة الابتدائية يجب أن تكون مصفوفة
  };
}

/**
 * مجموعات الحقول لتنظيم عرض النموذج في واجهة المستخدم
 * تم تحديثها لتشمل وحدة التسعير والتوفر
 */
export const FIELD_GROUPS = {
  serviceInfo: {
    title: "معلومات الخدمة",
    fields: ["name", "description", "category_id"],
  },
  pricing: {
    title: "التسعير والمدة",
    fields: ["booking_type", "price", "min_duration"],
  },
  // availability: {
  //   title: "أوقات وتواريخ التوفر",
  //   fields: ["availability"],
  // },
  location: {
    title: "موقع الخدمة",
    fields: ["location", "address"],
  },
  media: {
    title: "الوسائط والصور",
    fields: ["images"],
  },
  additionalInfo: {
    title: "مرافق إضافية",
    fields: ["amenities", "new_amenities"],
  },
} as const;

/**
 * أنواع الحقول لتحديد أي مكون سيتم عرضه لكل حقل
 * (e.g., text, textarea, select)
 */
export const FIELD_TYPES: Record<keyof typeof serviceSchema.shape, string> = {
  name: "text",
  description: "textarea",
  category_id: "category_id",
  booking_type: "booking_type", // حقل جديد لتحديد وحدة التسعير
  price: "number",
  min_duration: "number", // تم تغيير الاسم ليكون عاماً
  // availability: "availability_scheduler", // نوع مخصص لواجهة تحديد التوفر
  location: "text",
  address: "text",
  images: "images",
  amenities: "amenities",
  new_amenities: "new_amenities",
};

/**
 * التسميات العربية لكل حقل.
 * بعض التسميات (مثل السعر) ستكون ديناميكية في واجهة المستخدم
 */
export const FIELD_LABELS: Record<keyof typeof serviceSchema.shape, string> = {
  name: "اسم الخدمة",
  description: "تفاصيل الخدمة",
  category_id: "تصنيف الخدمة",
  booking_type: "طريقة التسعير",
  price: "السعر", // سيتم تعديله في الواجهة إلى "السعر/ساعة" أو "السعر/يوم"
  min_duration: "أقل مدة للحجز", // سيتم تعديله إلى "ساعة" أو "يوم"
  // availability: "تحديد أوقات وتواريخ التوفر",
  location: "الموقع (مثال: الرياض، جدة)",
  address: "العنوان التفصيلي",
  images: "معرض الصور",
  amenities: "المرافق والخدمات المتوفرة",
  // new_amenities: "مرافق إضافية",
};

/**
 * placeholder لكل حقل
 */
export const FIELD_PLACEHOLDERS: Record<
  keyof typeof serviceSchema.shape,
  string
> = {
  name: "مثال: استراحة للمناسبات العائلية",
  description: "اكتب وصفاً جذاباً للخدمة وما يميزها...",
  category_id: "اختر التصنيف المناسب",
  booking_type: "اختر طريقة التسعير",
  price: "0.00",
  min_duration: "1",
  // availability: "", // لا يوجد placeholder لهذا النوع المخصص
  location: "أدخل المدينة أو الحي",
  address: "اسم الشارع، رقم المبنى، إلخ...",
  images: "أضف صوراً للخدمة",
  new_amenities: "أضف مرافق غير موجودة في القائمة مثل: واي فاي، مكان اطفال ...",
  amenities: "اختر المرافق المتوفرة",
};

/**
 * دالة مساعدة للحصول على كافة البيانات الوصفية (metadata) لأي حقل
 * بناءً على مفتاحه (اسمه البرمجي).
 */
export const getFieldMeta = (
  key: keyof typeof serviceSchema.shape,
  options: Awaited<ReturnType<typeof loadFieldOptions>>
) => ({
  label: FIELD_LABELS[key],
  type: FIELD_TYPES[key],
  placeholder: FIELD_PLACEHOLDERS[key],
  // `options` ستحتوي على الخيارات القادمة من قاعدة البيانات
  options: options[key as keyof typeof options] ?? [],
});
