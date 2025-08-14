export const NAV_LINKS = [
  {
    href: "/vendor-register",
    key: "vendor_register",
    label: "سجّل كمقدّم خدمة",
  },
  { href: "/services/plumbing", key: "plumbing", label: "السباكة" },
  { href: "/services/cladding", key: "cladding", label: "الكلادينج" },
  { href: "/services/electricity", key: "electricity", label: "الكهرباء" },
  { href: "/services/painting", key: "painting", label: "الدهان" },
  {
    href: "/services/maintenance",
    key: "maintenance",
    label: "الصيانة العامة",
  },
  { href: "/offers", key: "offers", label: "العروض" },
  { href: "/contact", key: "contact_us", label: "الدعم" },
];

export const FEATURES = [
  {
    title: "خرائط حقيقية تعمل بدون إنترنت",
    icon: "/map.svg",
    variant: "green",
    description:
      "نوفر لك حلاً لاستخدام تطبيقنا أثناء التسلق، حيث يمكنك استخدام الخرائط دون اتصال بالإنترنت في أي وقت حتى في المناطق التي لا يوجد بها إشارة",
  },
  {
    title: "جدولة مغامرة",
    icon: "/calendar.svg",
    variant: "green",
    description:
      "جدول مغامرة مع أصدقائك. في العطلات، هناك العديد من العروض المثيرة من Hilink. وبذلك لن يكون هناك المزيد من النقاش",
  },
  {
    title: "تكنولوجيا الواقع المعزز",
    icon: "/tech.svg",
    variant: "green",
    description:
      "تستخدم التكنولوجيا الواقع المعزز كدليل لك أثناء السير في الغابة حتى قمة الجبل. مدعومة بأحدث التقنيات دون الحاجة إلى اتصال بالإنترنت",
  },
  {
    title: "مواقع جديدة كل شهر",
    icon: "/location.svg",
    variant: "orange",
    description:
      "الكثير من المواقع الجديدة كل شهر، لأن لدينا مجتمعًا عالميًا من المتسلقين الذين يشاركون أفضل تجاربهم في التسلق",
  },
];

export const SOCIALS = {
  title: "وسائل التواصل الاجتماعي",
  links: [
    "/facebook.svg",
    "/instagram.svg",
    "/twitter.svg",
    "/youtube.svg",
    "/wordpress.svg",
  ],
};

export const FIELD_NAMES = {
  firstName: "أسمك الاول",
  lastName: "اسمك الثاني",
  email: "البريد الإلكتروني",
  phone: "رقم الهاتف",
  password: "كلمة المرور",
};

export const FIELD_TYPES = {
  firstName: "text",
  email: "email",
  phone: "text",
  lastName: "text",
  password: "password",
};

export const LOCATIONS = [
  {
    id: "riyadh",
    value: "الرياض",
  },
  {
    id: "jeddah",
    value: "جدة",
  },
  {
    id: "dammam",
    value: "الدمام",
  },
  {
    id: "mecca",
    value: "مكة",
  },
];

export const AMENITIES = [
  "إنترنت مجاني",
  "بوفيه مفتوح",
  "نظام صوتي",
  "جهاز عرض (بروجيكتور)",
  "مواقف سيارات",
  "خدمة الضيافة",
];

export const CAPACITIES = [
  { label: "حتى 50 شخصًا", value: "50" },
  { label: "حتى 100 شخص", value: "100" },
  { label: "حتى 200 شخص", value: "200" },
  { label: "حتى 500 شخص", value: "500" },
  { label: "أكثر من 500 شخص", value: "1000" },
];

export const FIELD_NAMES_VENDOR = {
  business_name: "اسم النشاط التجاري",
  phone_number: "رقم الهاتف",
  city: "الموقع",
  description: "نبذة عن النشاط التجاري",
  national_id_image_url: "صورة البطاقه الشخصيه",
  license_document_url: "رابط الترخيص",
  service_type: "نوع الخدمة",
};

export const FIELD_TYPES_VENDOR = {
  business_name: "text",
  phone_number: "text",
  city: "text",
  description: "text",
  national_id_image_url: "url",
  license_document_url: "url",
  service_type: "text",
};
