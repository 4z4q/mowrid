import type { Metadata } from "next";
import Link from "next/link";
import { Search } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "الأسئلة الشائعة - لحظات",
  description: "إجابات الأسئلة الشائعة حول منصة لحظات، خدماتها، وسياساتها.",
};

export default function FAQPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-7xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight mb-4">
          الأسئلة الشائعة
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          اعثر على إجابات الأسئلة الشائعة حول منصة لحظات، خدمات الحجز،
          وسياساتنا.
        </p>

        {/* شريط البحث */}
        <div className="relative max-w-md mx-auto mt-8">
          <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            type="search"
            placeholder="ابحث عن أسئلة..."
            className="pr-10 w-full"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 ">
        {/* الشريط الجانبي للشاشات الكبيرة */}
        <div className="hidden lg:block">
          <div className="sticky top-24 space-y-6">
            <h3 className="font-medium text-lg mb-4">فئات الأسئلة الشائعة</h3>
            <nav className="space-y-2">
              {faqCategories.map((category) => (
                <Link
                  key={category.id}
                  href={`#${category.id}`}
                  className="flex items-center justify-between text-sm hover:text-primary transition-colors py-2 px-3 rounded-md hover:bg-secondary"
                >
                  <span>{category.name}</span>
                  <Badge variant="outline" className="mr-2">
                    {category.count}
                  </Badge>
                </Link>
              ))}
            </nav>

            <Separator className="my-6" />

            <div className="bg-muted p-4 rounded-lg">
              <h4 className="font-medium mb-2">هل لديك المزيد من الأسئلة؟</h4>
              <p className="text-sm text-muted-foreground mb-4">
                إذا لم تجد الإجابة، تواصل مع فريق الدعم الخاص بنا.
              </p>
              <Button asChild className="w-full">
                <Link href="/contact">اتصل بالدعم</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* المحتوى الرئيسي */}
        <div className="lg:col-span-3">
          {/* تبويب للشاشات الصغيرة */}
          <div className="lg:hidden mb-8 " >
            <Tabs defaultValue="general" dir="rtl">
              <TabsList className="w-full justify-start overflow-x-auto flex-nowrap whitespace-nowrap  ">
                {faqCategories.map((category) => (
                  <TabsTrigger
                    key={category.id}
                    value={category.id}
                    className="min-w-fit px-4 py-2"
                  >
                    {category.name}
                  </TabsTrigger>
                ))}
              </TabsList>

              {faqCategories.map((category) => (
                <TabsContent key={category.id} value={category.id}>
                  <FAQSection
                    title={category.name}
                    description={category.description}
                    faqs={faqData.filter((faq) => faq.category === category.id)}
                  />
                </TabsContent>
              ))}
            </Tabs>
          </div>

          {/* الأقسام للشاشات الكبيرة */}
          <div className="hidden lg:block space-y-12">
            {faqCategories.map((category) => (
              <div key={category.id} id={category.id}>
                <FAQSection
                  title={category.name}
                  description={category.description}
                  faqs={faqData.filter((faq) => faq.category === category.id)}
                />
              </div>
            ))}
          </div>

          {/* التواصل مع الدعم - الشاشات الصغيرة */}
          <div className="lg:hidden mt-12 bg-muted p-6 rounded-lg text-center">
            <h3 className="font-medium text-lg mb-2">
              هل لديك المزيد من الأسئلة؟
            </h3>
            <p className="text-muted-foreground mb-4">
              إذا لم تجد الإجابة، تواصل مع فريق الدعم الخاص بنا.
            </p>
            <Button asChild>
              <Link href="/contact">اتصل بالدعم</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function FAQSection({
  title,
  description,
  faqs,
}: {
  title: string;
  description: string;
  faqs: typeof faqData;
}) {
  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold mb-2">{title}</h2>
      <p className="text-muted-foreground mb-6">{description}</p>

      <Accordion type="single" collapsible className="space-y-4">
        {faqs.map((faq) => (
          <AccordionItem
            key={faq.id}
            value={faq.id}
            className="border rounded-lg px-4"
          >
            <AccordionTrigger className="text-right py-4 hover:no-underline">
              <div className="flex items-start justify-end">
                {faq.isPopular && (
                  <Badge variant="secondary" className="ml-2 mt-0.5">
                    شائع
                  </Badge>
                )}
                <span>{faq.question}</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-2 pb-4">
              <div
                className="text-muted-foreground space-y-4"
                dangerouslySetInnerHTML={{ __html: faq.answer }}
              />

              {faq.relatedLinks && (
                <div className="mt-4 pt-4 border-t">
                  <p className="text-sm font-medium mb-2">موارد مرتبطة:</p>
                  <ul className="space-y-1">
                    {faq.relatedLinks.map((link, index) => (
                      <li key={index}>
                        <Link
                          href={link.url}
                          className="text-sm text-primary hover:underline"
                        >
                          {link.text}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-4 pt-4 border-t flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                  هل كانت هذه الإجابة مفيدة؟
                </span>
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    نعم
                  </Button>
                  <Button variant="outline" size="sm">
                    لا
                  </Button>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}

// فئات الأسئلة الشائعة
const faqCategories = [
  {
    id: "general",
    name: "أسئلة عامة",
    count: 5,
    description: "معلومات أساسية عن منصة لحظات وكيفية عملها.",
  },
  {
    id: "services",
    name: "الخدمات والحجوزات",
    count: 4,
    description: "أسئلة حول عملية الحجز، القاعات، والتقييمات.",
  },
  {
    id: "account",
    name: "الحساب والملف الشخصي",
    count: 3,
    description: "معلومات حول إدارة حسابك وتفضيلاتك.",
  },
  {
    id: "bookings",
    name: "الحجوزات والعروض",
    count: 4,
    description: "تفاصيل حول حجز القاعات، العروض، والترقيات.",
  },
  {
    id: "payments",
    name: "الدفعات والفوترة",
    count: 3,
    description: "معلومات حول طرق الدفع، المبالغ المستردة، والمشكلات المالية.",
  },
  {
    id: "technical",
    name: "الدعم التقني",
    count: 3,
    description: "مساعدة في المشكلات التقنية، التوافق، واستخدام التطبيق.",
  },
];

// بيانات الأسئلة الشائعة
const faqData = [
  {
    id: "faq-1",
    category: "general",
    question: "ما هي منصة لحظات؟",
    answer:
      "منصة لحظات هي منصة شاملة تقدم خدمات حجز قاعات واحتفالات في إب واليمن. نهدف إلى مساعدة العملاء على تنظيم مناسباتهم بسهولة من خلال تقديم خيارات متنوعة، تقييمات، وتفاصيل القاعات.<br><br>نغطي خدمات مثل قاعات الزفاف، المناسبات الخاصة، والحفلات المحلية بأسعار تناسب الجميع.",
    isPopular: true,
    relatedLinks: [
      { text: "من نحن", url: "/about" },
      { text: "عملية الحجز", url: "/about#booking-process" },
    ],
  },
  {
    id: "faq-2",
    category: "general",
    question: "كيف أستخدم الموقع؟",
    answer:
      "موقعنا منظم على النحو التالي:<br><br><ul><li><strong>الرئيسية:</strong> أحدث القاعات، العروض، وأخبار المناسبات</li><li><strong>الخدمات:</strong> تصفح القاعات حسب الفئة</li><li><strong>الحجوزات:</strong> تفاصيل كاملة عن القاعات المتاحة</li><li><strong>العروض:</strong> عروض خاصة على القاعات</li><li><strong>لوحة التحكم:</strong> إدارة حجوزاتك وتفضيلاتك</li></ul><br>استخدم شريط البحث في الأعلى للعثور على قاعة أو خدمة معينة بسرعة.",
    isPopular: false,
  },
  {
    id: "faq-3",
    category: "general",
    question: "هل التقييمات على الموقع محايدة؟",
    answer:
      "نعم، نفخر بتقديم تقييمات محايدة وموضوعية. فريقنا يتبع منهجية صارمة لتقييم القاعات بناءً على معايير محددة. لا نقبل دفعًا مقابل التقييمات ولا نسمح لأصحاب القاعات بتأثير تقييماتنا.<br><br>دخلنا يأتي من الشراكات، لكن هذا لا يؤثر على تقييماتنا. نكشف عن أي تعارض مصالح في تقييماتنا.",
    isPopular: true,
  },
  {
    id: "faq-4",
    category: "general",
    question: "كم مرة يتم تحديث المحتوى؟",
    answer:
      "نحدث محتوانا بانتظام لضمان الدقة. يتم نشر تقييمات جديدة أسبوعيًا، ويتم تحديث القاعات عند تغيير الأسعار أو التوفر.<br><br>صفحة العروض تُحدث يوميًا، ونقوم بمراجعة دورية للمحتوى القديم لضمان جودته.",
    isPopular: false,
  },
  {
    id: "faq-5",
    category: "general",
    question: "هل يمكنني المساهمة في الموقع؟",
    answer:
      "نعم! نرحب بالمساهمات بطرق مختلفة:<br><br><ul><li><strong>تقييمات المستخدمين:</strong> شارك تجربتك مع القاعات</li><li><strong>التعليقات:</strong> شارك في المناقشات</li><li><strong>مقالات الضيوف:</strong> أرسل خبرتك (بعد المراجعة)</li><li><strong>اقتراحات:</strong> أخبرنا بقاعات جديدة</li></ul><br>للمساهمة، أنشئ حسابًا. زر صفحة <a href='/contribute' class='text-primary hover:underline'>إرشادات المساهمة</a> للمزيد.",
    isPopular: false,
  },
  {
    id: "faq-6",
    category: "services",
    question: "كيف تختارون القاعات للتقييم؟",
    answer:
      "نختار القاعات بناءً على:<br><br><ul><li>الشعبية في السوق والطلب المحلي</li><li>الابتكار والجودة</li><li>اقتراحات العملاء</li><li>تنوع الأسعار والمواقع</li></ul><br>نهدف لتغطية شاملة لقاعات إب والمناطق المجاورة.",
    isPopular: true,
  },
  {
    id: "faq-7",
    category: "services",
    question: "ما معنى نظام التقييم الخاص بكم؟",
    answer:
      "نستخدم مقياس 5 نجوم مع زيادات نصف نجمة:<br><br><ul><li><strong>5 نجوم:</strong> استثنائي - الأفضل بدون عيوب</li><li><strong>4 نجوم:</strong> ممتاز - بسيطة العيوب</li><li><strong>3 نجوم:</strong> جيد - أداء جيد مع بعض المشكلات</li><li><strong>2 نجمة:</strong> مقبول - العيوب أكثر من المميزات</li><li><strong>1 نجمة:</strong> ضعيف - مشكلات كبيرة</li></ul><br>التقييم يعتمد على السعر، التصميم، والخدمة.",
    isPopular: false,
  },
  {
    id: "faq-8",
    category: "services",
    question: "هل يمكنني اقتراح قاعة للتقييم؟",
    answer:
      "نرحب بالاقتراحات! لتقديم اقتراح:<br><br><ol><li>سجل الدخول لحسابك</li><li>انتقل إلى صفحة 'اتصل بنا'</li><li>اختر 'طلب تقييم' من القائمة</li><li>املأ النموذج بتفاصيل القاعة</li></ol><br>لا نضمن تقييم كل اقتراح، لكننا نراعي طلبات العملاء.",
    isPopular: false,
  },
  {
    id: "faq-9",
    category: "services",
    question: "كيف أقوم بتصفية القاعات؟",
    answer:
      "نقدم خيارات تصفية لمساعدتك:<br><br><ul><li><strong>فئات:</strong> اختر نوع القاعة</li><li><strong>السعر:</strong> اختر حسب ميزانيتك</li><li><strong>التقييم:</strong> اعرض القاعات الممتازة</li><li><strong>الموقع:</strong> اختر قاعات في إب أو مناطق أخرى</li></ul><br>يمكنك ترتيب النتائج حسب التقييم أو السعر.",
    isPopular: false,
  },
  {
    id: "faq-10",
    category: "account",
    question: "كيف أنشئ حسابًا؟",
    answer:
      "إنشاء حساب سهل ومجاني:<br><br><ol><li>اضغط على 'تسجيل' في الزاوية العلوية اليمنى</li><li>أدخل بريدك الإلكتروني وكلمة المرور</li><li>تأكد من بريدك الإلكتروني عبر الرابط الذي نرسله</li><li>أكمل ملفك الشخصي</li></ol><br>يمكنك التسجيل باستخدام Google أو Facebook. الحساب يسمح بإدارة حجوزاتك وتفضيلاتك.",
    isPopular: true,
  },
  {
    id: "faq-11",
    category: "account",
    question: "كيف أدير إعدادات الإشعارات؟",
    answer:
      "لإدارة الإشعارات:<br><br><ol><li>سجل الدخول لحسابك</li><li>انتقل إلى لوحة التحكم</li><li>اختر 'الإعدادات'</li><li>اضغط على 'الإشعارات'</li></ol><br>يمكنك تخصيص:<br><ul><li>النشرات البريدية</li><li>تنبيهات العروض</li><li>تذكيرات الحجز</li></ul>",
    isPopular: false,
  },
  {
    id: "faq-12",
    category: "account",
    question: "كيف أحذف حسابي؟",
    answer:
      "لحذف حسابك:<br><br><ol><li>سجل الدخول</li><li>انتقل إلى لوحة التحكم</li><li>اختر 'الإعدادات'</li><li>اضغط على 'حذف الحساب'</li><li>اتبع خطوات التأكيد</li></ol><br>الحذف نهائي وسيؤدي إلى فقدان بياناتك. إذا كنت تواجه مشكلة، تواصل مع <a href='/contact' class='text-primary hover:underline'>فريق الدعم</a>.",
    isPopular: false,
  },
  {
    id: "faq-13",
    category: "bookings",
    question: "كيف أحجز قاعة عبر الموقع؟",
    answer:
      "الحجز بسيط:<br><br><ol><li>ابحث عن القاعة المطلوبة</li><li>اضغط على القاعة لعرض التفاصيل</li><li>اضغط 'احجز الآن'</li><li>اختر التاريخ والوقت</li><li>أدخل بياناتك</li><li>راجع التفاصيل وأكد</li><li>أكمل الدفع إن لزم</li></ol><br>ستتلقى بريدًا إلكترونيًا للتأكيد، ويمكنك إدارة الحجوزات من لوحة التحكم.",
    isPopular: true,
  },
  {
    id: "faq-14",
    category: "bookings",
    question: "هل يمكنني إلغاء أو إعادة جدولة الحجز؟",
    answer:
      "نعم، يمكنك الإلغاء أو إعادة الجدولة حسب سياسة القاعة:<br><br><strong>للإلغاء:</strong><ol><li>انتقل إلى لوحة التحكم</li><li>اختر 'الحجوزات'</li><li>ابحث عن الحجز واضغط 'إلغاء'</li><li>اتبع التعليمات</li></ol><br><strong>لإعادة الجدولة:</strong><ol><li>انتقل إلى لوحة التحكم</li><li>اختر 'الحجوزات'</li><li>اضغط 'إعادة جدولة'</li><li>اختر موعدًا جديدًا وأكد</li></ol><br>سياسات الإلغاء تختلف حسب القاعة، وقد تكون هناك رسوم.",
    isPopular: false,
  },
  {
    id: "faq-15",
    category: "bookings",
    question: "كيف أستفيد من عرض أو ترويج؟",
    answer:
      "لاستخدام عرض:<br><br><ol><li>تصفح عروضنا في صفحة العروض</li><li>اضغط على العرض المطلوب</li><li>اضغط 'استخدم العرض' أو انسخ الكود</li><li>أدخل الكود أثناء الحجز</li></ol><br>بعض العروض تتطلب تسجيل الدخول، وتحتوي على شروط (مثل تاريخ الانتهاء). التفاصيل موجودة في صفحة العرض.",
    isPopular: true,
  },
  {
    id: "faq-16",
    category: "bookings",
    question: "ماذا أفعل إذا واجهت مشكلة مع قاعة حجزتها؟",
    answer:
      "إذا واجهت مشكلة:<br><br><ol><li>تواصل مع صاحب القاعة مباشرة عبر بيانات التأكيد</li><li>إذا لم يتم الحل، انتقل إلى لوحة التحكم > الحجوزات</li><li>اضغط 'بلغ عن مشكلة'</li><li>املأ النموذج بتفاصيل المشكلة</li><li>فريقنا سيرد خلال 24-48 ساعة</li></ol><br>للمشكلات العاجلة، تواصل عبر صفحة الاتصال.",
    isPopular: false,
  },
  {
    id: "faq-17",
    category: "payments",
    question: "ما هي طرق الدفع المتاحة؟",
    answer:
      "نقبل طرق دفع متنوعة:<br><br><ul><li><strong>البطاقات:</strong> فيزا، ماستركارد</li><li><strong>المحافظ الرقمية:</strong> PayPal (إن توفر)</li><li><strong>التحويل البنكي:</strong> عبر بنك الكريمي</li><li><strong>الدفع عند الاستلام:</strong> في بعض القاعات</li></ul><br>الخيارات تعتمد على القاعة وموقعك، وستظهر أثناء الدفع.",
    isPopular: true,
  },
  {
    id: "faq-18",
    category: "payments",
    question: "كيف تعمل عملية الاسترداد؟",
    answer:
      "سياسات الاسترداد تختلف حسب القاعة:<br><br><ul><li>الإلغاء قبل 24 ساعة يؤهل لاسترداد كامل</li><li>الإلغاء بعد 24 ساعة قد يخضع لرسوم</li><li>عدم الحضور لا يؤهل لاسترداد</li><li>مشكلات الجودة تُعالج حالة بحالة</li></ul><br>لطلب استرداد:<br><ol><li>انتقل إلى لوحة التحكم > الحجوزات</li><li>اضغط 'طلب استرداد'</li><li>حدد السبب</li><li>أرسل النموذج</li></ol><br>الاسترداد يستغرق 3-5 أيام عمل.",
    isPopular: false,
  },
  {
    id: "faq-19",
    category: "payments",
    question: "هل بيانات الدفع آمنة؟",
    answer:
      "نعم، نأخذ أمان الدفع على محمل الجد:<br><br><ul><li>نستخدم تشفير SSL لجميع المعاملات</li><li>نعمل مع مزودين موثوقين</li><li>لا نحتفظ ببيانات البطاقات الكاملة</li><li>نستخدم أنظمة كشف الاحتيال</li></ul><br>ننصح باستخدام كلمات مرور قوية.",
    isPopular: false,
  },
  {
    id: "faq-20",
    category: "technical",
    question: "أي المتصفحات والأجهزة مدعومة؟",
    answer:
      "الموقع مُحسّن لمتصفحات وأجهزة متنوعة:<br><br><strong>المتصفحات المدعومة:</strong><ul><li>جوجل كروم (آخر 2 إصدارات)</li><li>فايرفوكس (آخر 2 إصدارات)</li><li>سفاري (آخر 2 إصدارات)</li><li>إيدج (آخر 2 إصدارات)</li></ul><br><strong>الأجهزة المدعومة:</strong><ul><li>أجهزة الكمبيوتر (ويندوز، ماك)</li><li>التابلت (iOS، أندرويد)</li><li>الهواتف (iOS، أندرويد)</li></ul><br>نستخدم تصميم متجاوب لجميع الأحجام.",
    isPopular: false,
  },
  {
    id: "faq-21",
    category: "technical",
    question: "الموقع لا يعمل بشكل صحيح، ماذا أفعل؟",
    answer:
      "إذا واجهت مشكلة في التحميل، جرب هذه الخطوات:<br><br><ol><li><strong>أعد تحميل الصفحة:</strong> اضغط F5 أو Ctrl+R</li><li><strong>امسح ذاكرة التخزين المؤقت:</strong> من إعدادات المتصفح</li><li><strong>جرب متصفحًا آخر:</strong> لتحديد المشكلة</li><li><strong>تحقق من الإنترنت:</strong> جرب مواقع أخرى</li><li><strong>عطل الإضافات:</strong> قد تتداخل مع الأداء</li><li><strong>حدّث المتصفح:</strong> تأكد من استخدام الإصدار الأحدث</li></ol><br>إذا استمرت المشكلة، تواصل مع الدعم مع تفاصيل جهازك.",
    isPopular: true,
  },
  {
    id: "faq-22",
    category: "technical",
    question: "كيف أفعل الإشعارات في المتصفح؟",
    answer:
      "لتلقي الإشعارات:<br><br><strong>على الكمبيوتر:</strong><ol><li>عند الطلب، اضغط 'السماح'</li><li>إذا رفضتها سابقًا، عدّل الإعدادات:</li></ol><ul><li><strong>كروم:</strong> الإعدادات > الخصوصية > إشعارات المواقع</li><li><strong>فايرفوكس:</strong> الإعدادات > الخصوصية > إشعارات</li><li><strong>سفاري:</strong> التفضيلات > المواقع > الإشعارات</li></ul><br><strong>على الموبايل:</strong><br>الإشعارات محدودة، ننصح بتفعيل الإشعارات البريدية من حسابك.",
    isPopular: false,
  },
];
