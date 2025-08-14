import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Calendar, FileText, Shield } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const metadata: Metadata = {
  title: "سياسة الخصوصية | لحظات",
  description: "تعرف على كيفية جمع واستخدام لحظات لحماية معلوماتك الشخصية.",
};

export default function PrivacyPage() {
  return (
    <div className="container max-w-4xl py-12" dir="rtl">
      <div className="mb-8 space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">سياسة الخصوصية</h1>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <span>آخر تحديث: 15 مايو 2025</span>
        </div>
        <p className="text-xl text-muted-foreground">
          خصوصيتك مهمة لدينا. هذه السياسة توضح كيف نجمع، نستخدم، ونحمي معلوماتك.
        </p>
      </div>

      <Tabs defaultValue="overview" className="mb-8" dir="rtl">
        <TabsList className="grid w-full grid-cols-3 lg:w-auto">
          <TabsTrigger value="overview">نظرة عامة</TabsTrigger>
          <TabsTrigger value="your-rights">حقوقك</TabsTrigger>
          <TabsTrigger value="full-policy">السياسة الكاملة</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="mt-6 rounded-lg border p-6">
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Shield className="mt-1 h-5 w-5 text-primary" />
              <div>
                <h3 className="font-medium">التزامنا بحماية الخصوصية</h3>
                <p className="text-muted-foreground">
                  نجمع فقط المعلومات اللازمة لتقديم خدماتنا ونلتزم بحماية
                  خصوصيتك.
                </p>
              </div>
            </div>
            <Separator />
            <h3 className="font-medium">المعلومات التي نجمعها</h3>
            <ul className="grid gap-2 text-muted-foreground">
              <li>• معلومات الحساب (الاسم، البريد الإلكتروني، كلمة المرور)</li>
              <li>• معلومات الملف الشخصي (صورة، سيرة ذاتية)</li>
              <li>• المحتوى الذي تنشئه (تقييمات، تعليقات)</li>
              <li>• معلومات الاستخدام (كيفية تفاعلك مع خدماتنا)</li>
              <li>• معلومات الجهاز (نوع المتصفح، عنوان IP)</li>
            </ul>
            <Button variant="outline" className="mt-2" asChild>
              <Link href="#full-policy-section">
                اقرأ السياسة الكاملة <ArrowLeft className="mr-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </TabsContent>
        <TabsContent value="your-rights" className="mt-6 rounded-lg border p-6">
          <div className="space-y-4">
            <h3 className="font-medium">حقوقك في الخصوصية</h3>
            <p className="text-muted-foreground">
              حسب موقعك، قد تمتلك الحقوق التالية بشأن معلوماتك الشخصية:
            </p>
            <ul className="grid gap-2 text-muted-foreground">
              <li>• الحق في الوصول إلى معلوماتك الشخصية</li>
              <li>• الحق في تصحيح المعلومات غير الدقيقة</li>
              <li>• الحق في حذف معلوماتك الشخصية</li>
              <li>• الحق في تقييد معالجة بياناتك</li>
              <li>• الحق في نقل بياناتك</li>
              <li>• الحق في الاعتراض على معالجة بياناتك</li>
            </ul>
            <p className="text-muted-foreground">
              لممارسة هذه الحقوق، تواصل معنا على privacy@lahazat.com.
            </p>
            <Button variant="outline" className="mt-2" asChild>
              <Link href="/privacy/request">
                قدم طلب خصوصية <ArrowLeft className="mr-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </TabsContent>
        <TabsContent value="full-policy" className="mt-6">
          <div
            id="full-policy-section"
            className="prose prose-lg max-w-none dark:prose-invert"
          >
            <h2 className="scroll-m-20 text-2xl font-semibold tracking-tight">
              1. المقدمة
            </h2>
            <p>
              هذه سياسة الخصوصية توضح كيف تجمع لحظات (نحن، لنا)، تستخدم،
              تشارك، وتحمي معلومات المستخدمين (أنت) لموقعنا، تطبيقاتنا،
              وخدماتنا (مجتمعة، الخدمات). باستخدام خدماتنا، توافق على جمع،
              استخدام، ومشاركة معلوماتك كما هو موضح في هذه السياسة.
            </p>
            <p>
              نحن ملتزمون بحماية خصوصيتك وضمان تجربتك الإيجابية عند استخدام
              خدماتنا. هذه السياسة توضح ممارساتنا في التعامل مع البيانات
              والخيارات المتاحة لك.
            </p>

            <h2 className="scroll-m-20 text-2xl font-semibold tracking-tight">
              2. المعلومات التي نجمعها
            </h2>
            <p>نجمع المعلومات بالطرق التالية:</p>
            <h3 className="scroll-m-20 text-xl font-semibold tracking-tight">
              2.1 المعلومات التي تقدمها
            </h3>
            <ul>
              <li>
                <strong>معلومات الحساب:</strong> عند إنشاء حساب، نجمع اسمك،
                بريدك الإلكتروني، كلمة المرور، ومعلومات أخرى تقدمها أثناء
                التسجيل.
              </li>
              <li>
                <strong>معلومات الملف الشخصي:</strong> المعلومات التي تضيفها إلى
                ملفك، مثل صورة، سيرة ذاتية، موقع، وتفضيلات.
              </li>
              <li>
                <strong>المحتوى:</strong> المعلومات التي تنشرها، بما في ذلك
                التقييمات، التعليقات، ومنشورات المنتدى.
              </li>
              <li>
                <strong>المراسلات:</strong> المعلومات التي تقدمها عند التواصل
                معنا للدعم أو مع مستخدمين آخرين.
              </li>
              <li>
                <strong>معلومات المعاملات:</strong> إذا حجزت عبر خدماتنا، نجمع
                معلومات الدفع، العنوان، وتفاصيل أخرى لإكمال الحجز.
              </li>
            </ul>

            <h3 className="scroll-m-20 text-xl font-semibold tracking-tight">
              2.2 المعلومات التي نجمعها تلقائيًا
            </h3>
            <ul>
              <li>
                <strong>معلومات الاستخدام:</strong> كيفية استخدامك لخدماتنا، بما
                في ذلك الميزات، المحتوى، والأفعال.
              </li>
              <li>
                <strong>معلومات الجهاز:</strong> معلومات عن الجهاز، بما في ذلك
                النموذج، نظام التشغيل، المتصفح، وعنوان IP.
              </li>
              <li>
                <strong>معلومات الموقع:</strong> موقع عام مستنتج من عنوان IP.
              </li>
              <li>
                <strong>الكوكيز وتكنولوجيا التتبع:</strong> معلومات من الكوكيز،
                الشواحن، وتكنولوجيا مشابهة. للمزيد، انظر سياسة الكوكيز.
              </li>
            </ul>

            <h2 className="scroll-m-20 text-2xl font-semibold tracking-tight">
              3. كيف نستخدم معلوماتك
            </h2>
            <p>نستخدم المعلومات التي نجمعها للأغراض التالية:</p>
            <ul>
              <li>
                <strong>تقديم وتحسين الخدمات:</strong> لتقديم، صيانة، وتحسين
                خدماتنا، بما في ذلك تخصيص المحتوى.
              </li>
              <li>
                <strong>إدارة الحساب:</strong> لإنشاء وإدارة حسابك، التحقق من
                المستخدمين، وتقديم الدعم.
              </li>
              <li>
                <strong>المراسلات:</strong> للتواصل معك حول خدماتنا، الرد على
                استفساراتك، وإرسال تحديثات وعروض.
              </li>
              <li>
                <strong>البحث والتطوير:</strong> لإجراء أبحاث وتحليل لفهم
                استخدامك لخدماتنا.
              </li>
              <li>
                <strong>الأمان ومنع الاحتيال:</strong> للكشف عن المشكلات
                التقنية، الاختراقات، والأنشطة الاحتيالية.
              </li>
              <li>
                <strong>الامتثال القانوني:</strong> للامتثال للقوانين، العمليات
                القانونية، أو الطلبات الحكومية.
              </li>
            </ul>

            <h2 className="scroll-m-20 text-2xl font-semibold tracking-tight">
              4. كيف نشارك معلوماتك
            </h2>
            <p>قد نشارك معلوماتك في الحالات التالية:</p>
            <ul>
              <li>
                <strong>بموافقتك:</strong> عندما توافق صراحةً على مشاركة
                معلوماتك.
              </li>
              <li>
                <strong>مزودي الخدمات:</strong> مع مزودين خارجيين يقدمون خدمات
                مثل الاستضافة، تحليل البيانات، ومعالجة الدفعات.
              </li>
              <li>
                <strong>نقل الأعمال:</strong> إذا شاركنا في اندماج أو بيع أصول،
                قد تُنقل معلوماتك كجزء من العملية.
              </li>
              <li>
                <strong>المتطلبات القانونية:</strong> عندما تكون مطلوبة بالقانون
                أو الطلبات الحكومية.
              </li>
              <li>
                <strong>الأمان والسلامة:</strong> عندما نعتقد بصدق إن الإفشاء
                ضروري لحماية حقوقنا أو سلامتك.
              </li>
            </ul>

            <h2 className="scroll-m-20 text-2xl font-semibold tracking-tight">
              5. الكوكيز وتكنولوجيا التتبع
            </h2>
            <p>
              نستخدم الكوكيز وتكنولوجيا التتبع لجمع معلومات عن تصفحك وتمييزك عن
              مستخدمين آخرين. هذا يساعدنا على تحسين تجربتك وخدماتنا.
            </p>
            <p>
              يمكنك ضبط متصفحك لرفض الكوكيز، لكن بعض أجزاء خدماتنا قد لا تعمل
              بشكل صحيح إذا قمت بذلك.
            </p>

            <h2 className="scroll-m-20 text-2xl font-semibold tracking-tight">
              6. أمان البيانات
            </h2>
            <p>
              ننفذ تدابير تقنية وتنظيمية لحماية معلوماتك. لكن لا توجد طريقة لنقل
              أو تخزين إلكتروني 100% آمنة. نجتهد باستخدام وسائل مقبولة تجاريًا،
              لكن لا يمكننا ضمان الأمان المطلق.
            </p>

            <h2 className="scroll-m-20 text-2xl font-semibold tracking-tight">
              7. حفظ البيانات
            </h2>
            <p>
              نحتفظ بمعلوماتك طالما لزم ذلك لتحقيق الأغراض المذكورة، ما لم يطلب
              أو يسمح القانون بحفظ أطول. نحسب مدة الحفظ بناءً على طبيعة
              المعلومات ومخاطر الاستخدام غير المصرح به.
            </p>

            <h2 className="scroll-m-20 text-2xl font-semibold tracking-tight">
              8. حقوقك وخياراتك
            </h2>
            <p>حسب موقعك، قد تمتلك حقوقًا معينة، بما في ذلك:</p>
            <ul>
              <li>
                <strong>الوصول:</strong> يمكنك طلب الوصول إلى معلوماتك.
              </li>
              <li>
                <strong>التصحيح:</strong> يمكنك طلب تصحيح المعلومات غير الدقيقة.
              </li>
              <li>
                <strong>الحذف:</strong> يمكنك طلب حذف معلوماتك.
              </li>
              <li>
                <strong>التقييد:</strong> يمكنك طلب تقييد معالجة بياناتك.
              </li>
              <li>
                <strong>نقل البيانات:</strong> يمكنك طلب نسخة من بياناتك بصيغة
                قابلة للاستخدام.
              </li>
              <li>
                <strong>الاعتراض:</strong> يمكنك الاعتراض على معالجة بياناتك.
              </li>
            </ul>
            <p>لممارسة هذه الحقوق، تواصل معنا في قسم تواصل معنا أدناه.</p>

            <h2 className="scroll-m-20 text-2xl font-semibold tracking-tight">
              9. خصوصية الأطفال
            </h2>
            <p>
              خدماتنا ليست موجهة للأطفال دون 13 عامًا، ولا نجمع معلومات من أطفال
              دون 13 عامًا عن علم. إذا علمنا بجمعنا معلومات من طفل دون 13،
              سنحذفها بأسرع ما يمكن.
            </p>

            <h2 className="scroll-m-20 text-2xl font-semibold tracking-tight">
              10. نقل البيانات الدولي
            </h2>
            <p>
              معلوماتك قد تُنقل وتُعالج في بلدان أخرى غير بلد إقامتك. قد تختلف
              قوانين حماية البيانات في هذه البلدان. نفذنا تدابير لحماية معلوماتك
              وفقًا لهذه السياسة.
            </p>

            <h2 className="scroll-m-20 text-2xl font-semibold tracking-tight">
              11. التغييرات في هذه السياسة
            </h2>
            <p>
              قد نحدث هذه السياسة من وقت لآخر. إذا كانت التغييرات كبيرة، سنعلمك
              بالبريد أو بنشر إشعار على موقعنا قبل أن تصبح نافذة. ننصحك بمراجعة
              السياسة بشكل دوري.
            </p>

            <h2 className="scroll-m-20 text-2xl font-semibold tracking-tight">
              12. تواصل معنا
            </h2>
            <p>
              إذا كانت لديك أسئلة، مخاوف، أو طلبات حول هذه السياسة أو ممارساتنا،
              تواصل معنا عبر:
            </p>
            <p className="font-medium ">
              البريد الإلكتروني: privacy@lahazat.com
              <br />
              العنوان: شارع العدين إب، اليمن
              <br />
              الهاتف: (+967) 780 842 038
            </p>
          </div>
        </TabsContent>
      </Tabs>

      <div className="my-8 flex flex-col gap-4 rounded-lg bg-muted p-6">
        <div className="flex items-start gap-4">
          <FileText className="mt-1 h-6 w-6 text-primary" />
          <div>
            <h3 className="text-lg font-medium">وثائق ذات صلة</h3>
            <p className="text-muted-foreground">يرجى مراجعة سياساتنا الأخرى</p>
          </div>
        </div>
        <Separator />
        <div className="grid gap-2">
          <Link
            href="/terms"
            className="flex items-center text-primary hover:underline"
          >
            شروط الخدمة <ArrowLeft className="mr-1 h-4 w-4" />
          </Link>
          <Link
            href="/cookies"
            className="flex items-center text-primary hover:underline"
          >
            سياسة الكوكيز <ArrowLeft className="mr-1 h-4 w-4" />
          </Link>
          <Link
            href="/community-guidelines"
            className="flex items-center text-primary hover:underline"
          >
            إرشادات المجتمع <ArrowLeft className="mr-1 h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="rounded-lg border p-6">
        <h2 className="mb-4 text-xl font-semibold">
          هل لديك أسئلة حول خصوصيتك؟
        </h2>
        <p className="mb-4 text-muted-foreground">
          إذا كانت لديك أسئلة أو مخاوف حول ممارساتنا أو تريد ممارسة حقوقك، تواصل
          مع فريق الخصوصية.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/contact?subject=Privacy">تواصل مع فريق الخصوصية</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/privacy/request">قدم طلب بيانات</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
