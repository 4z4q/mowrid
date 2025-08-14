import { z } from "zod";

export const signUpSchema = z.object({
  firstName: z.string().min(3, "الاسم الأول يجب أن يكون 3 أحرف على الأقل"),
  lastName: z.string().min(3, "اسم العائلة يجب أن يكون 3 أحرف على الأقل"),
  email: z.string().email("البريد الإلكتروني غير صالح"),
  phone: z
    .string()
    .optional()
    .refine((val) => !val || /^7[01378][0-9]{7}$/.test(val), {
      message: "رقم الهاتف يجب أن يكون 9 أرقام ويبدأ بـ 70، 71، 73، 77، 78",
    }),
  password: z.string().min(6, "كلمة المرور يجب أن تكون 6 أحرف على الأقل"),
});

export const signInSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6, "كلمة المرور يجب أن تكون 6 أحرف على الأقل"),
});

export const vendorProfileSchema = z.object({
  businessName: z.string().min(3),
  phoneNumber: z.string().min(8),
  location: z.string().min(3),
  serviceType: z.string().min(3),
  documentUrl: z.string().optional(),
  status: z.enum(["pending", "approved", "rejected"]).default("pending"),
});

export const paymentSchema = z.object({
  customer: z.string(),
  service: z.string(),
  eventDate: z.date(),
  id: z.string(),
  amount: z.number(),
  paymentMethod: z.string(),
  status: z.enum(["pending", "confirmed", "cancelled"]),
  email: z.string().email(),
});

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type Payment = z.infer<typeof paymentSchema>;

export const formSchema = z.object({
  firstName: z.string().min(1, "اسم العميل مطلوب."),
  serviceName: z.string().min(1, "اسم الخدمة مطلوب."),
  start_date: z.string({
    required_error: "تاريخ المناسبة مطلوب.",
    invalid_type_error: "التاريخ غير صالح.",
  }),
  id: z.string().uuid("معرّف غير صالح."),
  totalPrice: z.string().min(0, "يجب أن يكون المبلغ رقمًا موجبًا."),
  payment_method: z.string().min(1, "طريقة الدفع مطلوبة."),
  status: z.enum(["pending", "approved", "rejected"], {
    required_error: "حالة الدفع مطلوبة.",
  }),
  customerEmail: z.string().email("عنوان البريد الإلكتروني غير صالح."),
  customerPhon: z.string().optional(),
});

// مخطط لجدول service_availability
// const availabilitySchema = z.object({
//   day: z.enum(
//     [
//       "Saturday",
//       "Sunday",
//       "Monday",
//       "Tuesday",
//       "Wednesday",
//       "Thursday",
//       "Friday",
//     ],
//     {
//       required_error: "يجب تحديد يوم الأسبوع.",
//     }
//   ),
//   from: z.string().regex(/^(0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]$/, {
//     message: "يجب أن يكون الوقت بتنسيق HH:mm.",
//   }),
//   to: z.string().regex(/^(0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]$/, {
//     message: "يجب أن يكون الوقت بتنسيق HH:mm.",
//   }),
// });
// مخطط لجدول service_images
const gallerySchema = z.array(
  z.object({
    url: z.string().url({ message: "يجب أن يكون الرابط صالحًا" }).max(512, {
      message: "الرابط يجب ألا يتجاوز 512 حرفًا",
    }),
    is_primary: z.boolean().default(false),
    order: z.number().int().min(0).optional(),
  })
);

/**
 * مخطط التحقق للنموذج باستخدام Zod
 * تم تحديثه ليتوافق مع الحقول الديناميكية للتسعير
 */
export const serviceSchema = z.object({
  // --- معلومات الخدمة الأساسية ---
  name: z
    .string()
    .min(5, { message: "عنوان الخدمة يجب أن يتكون من 5 أحرف على الأقل." })
    .max(255, { message: "عنوان الخدمة يجب ألا يتجاوز 255 حرفًا." }),

  description: z
    .string()
    .min(20, { message: "الوصف يجب أن يحتوي على 20 حرفًا على الأقل." })
    .optional(),

  category_id: z.string({ required_error: "يرجى اختيار تصنيف الخدمة." }),

  // --- التسعير والمدة ---
  booking_type: z.enum(["hour", "day"], {
    required_error: "يرجى تحديد طريقة التسعير (بالساعة أو باليوم).",
  }),

  price: z.coerce
    .number({ invalid_type_error: "الرجاء إدخال سعر صحيح." })
    .positive({ message: "يجب أن يكون السعر رقمًا موجبًا وأكبر من صفر." }),

  min_duration: z.coerce // transform to ensure it's a number
    .number({ invalid_type_error: "الرجاء إدخال رقم صحيح للمدة." })
    .int({ message: "يجب أن تكون أقل مدة عددًا صحيحًا." })
    .min(1, { message: "أقل مدة للحجز هي 1 (ساعة أو يوم)." })
    .default(1),

  // --- التوفر ---
  // availability: availabilitySchema,

  // --- الموقع ---
  location: z.string().max(100, { message: "الموقع يجب ألا يتجاوز 100 حرف." }),

  address: z
    .string()
    .min(5, { message: "العنوان يجب أن يتكون من 5 أحرف على الأقل." })
    .optional(),

  // --- الوسائط والمعلومات الإضافية ---
  images: gallerySchema,

  amenities: z.array(z.string()).optional(),
  new_amenities: z.array(z.string()).optional(),
});

export type ServiceFormValues = z.infer<typeof serviceSchema>;

export const bookingSchema = z.object({
  serviceId: z.string(),
  date: z.object({
    from: z.date(),
    to: z.date().optional(),
  }),
  timeSlot: z.string(),
  customerName: z.string().nonempty("الاسم الكامل مطلوب"),
  customerPhone: z.string().nonempty("رقم الهاتف مطلوب"),
  customerEmail: z.string().email("البريد الإلكتروني غير صالح"),
  specialRequests: z.string().optional(),
  paymentMethod: z.enum(["card", "cash"]),
});

export type BookingFormData = z.infer<typeof bookingSchema>;
