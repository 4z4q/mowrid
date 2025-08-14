import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Calendar, FileText } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "شروط الخدمة | لحظات",
  description: "شروط وأحكام استخدام منصة لحظات.",
};

export default function TermsPage() {
  return (
    <div className="container max-w-4xl py-12" dir="rtl">
      <div className="mb-8 space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">شروط الخدمة</h1>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <span>آخر تحديث: 15 مايو 2025</span>
        </div>
        <p className="text-xl text-muted-foreground">
          يرجى قراءة هذه الشروط بعناية قبل استخدام منصتنا.
        </p>
      </div>

      <div className="prose prose-lg max-w-none dark:prose-invert">
        <div className="mb-8 flex flex-col gap-2 rounded-lg border p-4 shadow-sm">
          <h2 className="text-xl font-semibold">ملخص سريع</h2>
          <p className="text-muted-foreground">
            هذا الملخص لراحتك فقط ولا يشكل جزءًا من الشروط.
          </p>
          <ul className="grid gap-2">
            <li>يجب أن تكون عمري 18 عامًا على الأقل لاستخدام خدماتنا</li>
            <li>أنت مسؤول عن تأمين حسابك</li>
            <li>نحترم خصوصيتك ونحمي معلوماتك الشخصية</li>
            <li>محتواك يبقى ملكك، لكن لدينا ترخيص لاستخدامه</li>
            <li>قد نحذف الحسابات التي تنتهك شروطنا</li>
          </ul>
          <Button variant="outline" className="mt-2 w-fit" asChild>
            <Link href="#full-terms">
              اقرأ الشروط الكاملة <ArrowLeft className="mr-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div id="full-terms">
          <h2 className="scroll-m-20 text-2xl font-semibold tracking-tight">
            1. المقدمة
          </h2>
          <p>
            مرحبًا بك في لحظات. هذه شروط الخدمة (الشروط) تحكم وصولك واستخدامك
            لموقع لحظات، الخدمات، والتطبيقات (مجتمعة، الخدمات). بالوصول أو
            استخدام خدماتنا، فأنت توافق على الالتزام بهذه الشروط. إذا لم توافق
            على هذه الشروط، لا يمكنك الوصول أو استخدام الخدمات.
          </p>
          <p>
            لحظات توفر منصة للمستخدمين لقراءة وكتابة تقييمات عن قاعات المناسبات،
            حجز الخدمات، ولوصول محتوى متعلق بالاحتفالات. هذه الشروط تنطبق على
            جميع الزوار، المستخدمين، وغيرهم الذين يستخدمون خدماتنا.
          </p>

          <h2 className="scroll-m-20 text-2xl font-semibold tracking-tight">
            2. الحسابات والتسجيل
          </h2>
          <p>
            للوصول إلى بعض ميزات خدماتنا، قد يُطلب منك تسجيل حساب. عند التسجيل،
            توافق على تقديم معلومات دقيقة، حديثة، وكاملة عن نفسك. أنت مسؤول عن
            حماية كلمة المرور الخاصة بك وجميع الأنشطة التي تحدث تحت حسابك. توافق
            على إبلاغنا فورًا بأي استخدام غير مصرح به لحسابك.
          </p>
          <p>
            يجب أن تكون عمري 18 عامًا على الأقل لإنشاء حساب واستخدام خدماتنا.
            بالتسجيل، تؤكد أنك تبلغ 18 عامًا على الأقل.
          </p>

          <h2 className="scroll-m-20 text-2xl font-semibold tracking-tight">
            3. محتوى المستخدم
          </h2>
          <p>
            خدماتنا تسمح لك بنشر، ربط، تخزين، مشاركة، وجعل معلومات معينة، نصوص،
            صور، فيديوهات، أو مواد أخرى (محتوى المستخدم) متاحة. تحتفظ بحقوقك
            في المحتوى الذي تنشره وأنت المسؤول الوحيد عنه.
          </p>
          <p>
            بنشر المحتوى، تمنح لحظات ترخيصًا عالميًا، غير حصري، خالي من الرسوم
            (مع الحق في الترخيص الفرعي) لاستخدام، نسخ، معالجة، تعديل، نشر، عرض،
            وتوزيع هذا المحتوى في جميع الوسائل أو طرق التوزيع المعروفة حاليًا أو
            المستقبلية. هذا الترخيص يخولنا من جعل محتواك متاحًا للعالم ولسماح
            للآخرين بفعل الشيء نفسه.
          </p>

          <h2 className="scroll-m-20 text-2xl font-semibold tracking-tight">
            4. إرشادات المحتوى
          </h2>
          <p>توافق على عدم نشر محتوى المستخدم الذي:</p>
          <ul>
            <li>
              غير قانوني، ضار، مهدد، مسيء، متعمد، فاحش، أو ينتهك خصوصية الآخرين
            </li>
            <li>
              ينتهك أي براءة اختراع، علامة تجارية، سر تجاري، حقوق طبع ونشر، أو
              حقوق ملكية فكرية أخرى
            </li>
            <li>
              يحتوي على فيروسات برمجية أو أي كود مصمم لتعطيل، تدمير، أو تحديد
              وظيفة أي برمجيات أو أجهزة
            </li>
            <li>يشكل إعلانًا غير مصرح به أو بريدًا عشوائيًا (سبام)</li>
            <li>يحتوي على معلومات كاذبة أو مضللة مقدمة كحقائق</li>
          </ul>
          <p>
            نحتفظ بالحق في إزالة أي محتوى ينتهك هذه الإرشادات أو الذي نعتبره غير
            مناسب.
          </p>

          <h2 className="scroll-m-20 text-2xl font-semibold tracking-tight">
            5. التعديلات وإنهاء الخدمة
          </h2>
          <p>
            نحتفظ بالحق في تعديل أو إيقاف خدماتنا (أو أي جزء منها) مؤقتًا أو
            دائمًا مع أو بدون إشعار. لن نكون مسؤولين أمامك أو أي طرف ثالث لأي
            تعديل، تعليق، أو إنهاء للخدمات.
          </p>
          <p>
            قد نهمل أو نوقف حسابك فورًا، بدون إشعار مسبق أو مسؤولية، لأي سبب،
            بما في ذلك إذا انتهكت الشروط. عند الإنهاء، ستتوقف حقوقك في استخدام
            الخدمات فورًا.
          </p>

          <h2 className="scroll-m-20 text-2xl font-semibold tracking-tight">
            6. حدود المسؤولية
          </h2>
          <p>
            في أي حالة، لن تكون لحظات، موظفيها، أو وكلائها، مسؤولة أمامك عن أي
            أضرار مباشرة، غير مباشرة، خاصة، عقابية، أو تالية ناتجة عن:
          </p>
          <ul>
            <li>أخطاء أو عدم دقة في المحتوى</li>
            <li>أضرار شخصية أو ممتلكات ناتجة عن استخدام خدماتنا</li>
            <li>
              الوصول غير المصرح به لخوادمنا الآمنة و/أو أي معلومات شخصية مخزنة
              فيها
            </li>
            <li>انقطاع الخدمة أو توقفها</li>
            <li>فيروسات أو برمجيات ضارة قد تنتقل عبر خدماتنا</li>
            <li>محتوى المستخدم أو سلوك غير قانوني من طرف ثالث</li>
          </ul>

          <h2 className="scroll-m-20 text-2xl font-semibold tracking-tight">
            7. القانون الحاكم
          </h2>
          <p>
            هذه الشروط ستُحكم وتُفسر وفقًا لقوانين [إب، اليمن]، دون النظر إلى
            أحكام تعارض القوانين. فشلنا في فرض أي حق أو شرط في هذه الشروط لن
            يُعتبر تنازلاً عن تلك الحقوق.
          </p>

          <h2 className="scroll-m-20 text-2xl font-semibold tracking-tight">
            8. التغييرات في الشروط
          </h2>
          <p>
            نحتفظ بالحق في تعديل أو استبدال هذه الشروط في أي وقت. إذا كانت
            التغييرات كبيرة، سنحاول تقديم إشعار بمدة 30 يومًا على الأقل قبل أن
            تصبح الشروط الجديدة نافذة.
          </p>
          <p>
            بمواصلتك للوصول أو استخدام خدماتنا بعد أن تصبح التعديلات نافذة، فأنت
            توافق على الالتزام بالشروط الجديدة. إذا لم توافق، توقف عن استخدام
            الخدمات.
          </p>

          <h2 className="scroll-m-20 text-2xl font-semibold tracking-tight">
            9. تواصل معنا
          </h2>
          <p>إذا كانت لديك أي أسئلة حول هذه الشروط، تواصل معنا عبر:</p>
          <p className="font-medium">
            البريد الإلكتروني: legal@lahazat.com
            <br />
            العنوان: شارع المحطة، إب، اليمن
          </p>
        </div>

        <div className="my-8 flex flex-col gap-4 rounded-lg bg-muted p-6">
          <div className="flex items-start gap-4">
            <FileText className="mt-1 h-6 w-6 text-primary" />
            <div>
              <h3 className="text-lg font-medium">وثائق ذات صلة</h3>
              <p className="text-muted-foreground">
                يرجى مراجعة سياساتنا الأخرى
              </p>
            </div>
          </div>
          <Separator />
          <div className="grid gap-2">
            <Link
              href="/privacy"
              className="flex items-center text-primary hover:underline"
            >
              سياسة الخصوصية <ArrowLeft className="mr-1 h-4 w-4" />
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
      </div>
    </div>
  );
}
