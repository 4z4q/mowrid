"use client";
import { useCallback, useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  User,
  Mail,
  Phone,
  Lock,
  Building2,
  FileText,
  MapPin,
  CheckCircle,
} from "lucide-react";
import { toast } from "sonner";
import FormField from "@/components/website/vendor-component/form-field";
import { FileUploadField } from "@/components/website/vendor-component/file-upload-field";
import { createVendor } from "@/database/actions/vendor-action";

// بيانات المدن والأحياء
const locationData = {
  الرياض: ["المعذر", "العليا", "السليمانية", "حي الملك فهد", "النخيل"],
  جدة: ["البلد", "الحمراء", "الروضة", "الزهراء", "السلامة"],
  الدمام: ["الفيصلية", "الشاطئ", "النور", "العدامة", "الجلوية"],
  "مكة المكرمة": ["العزيزية", "المنصور", "الشبيكة", "الكعكية", "المعابدة"],
  "المدينة المنورة": ["الحرم", "قباء", "العنبرية", "العوالي", "أحد"],
};

interface FormData {
  // الخطوة 1
  fullName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  // الخطوة 2
  businessName: string;
  businessDescription: string;
  city: string;
  district: string;
  streetName: string;
  // الخطوة 3
  nationalId: File | null;
  businessLicense: File | null;
}

export default function VendorSignupWizardArabic() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    businessName: "",
    businessDescription: "",
    city: "",
    district: "",
    streetName: "",
    nationalId: null,
    businessLicense: null,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const totalSteps = 4;
  const progress = (currentStep / totalSteps) * 100;

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      if (!formData.fullName.trim()) newErrors.fullName = "الاسم الكامل مطلوب";
      if (!formData.email.trim()) newErrors.email = "البريد الإلكتروني مطلوب";
      else if (!/\S+@\S+\.\S+/.test(formData.email))
        newErrors.email = "البريد الإلكتروني غير صحيح";
      if (!formData.phone.trim()) newErrors.phone = "رقم الهاتف مطلوب";
      if (!formData.password) newErrors.password = "كلمة المرور مطلوبة";
      else if (formData.password.length < 8)
        newErrors.password = "كلمة المرور يجب أن تكون 8 أحرف على الأقل";
      if (formData.password !== formData.confirmPassword)
        newErrors.confirmPassword = "كلمات المرور غير متطابقة";
    }

    if (step === 2) {
      if (!formData.businessName.trim())
        newErrors.businessName = "اسم النشاط التجاري مطلوب";
      if (!formData.businessDescription.trim())
        newErrors.businessDescription = "وصف النشاط التجاري مطلوب";
      if (!formData.city) newErrors.city = "المدينة مطلوبة";
      if (!formData.district) newErrors.district = "الحي مطلوب";
      if (!formData.streetName.trim())
        newErrors.streetName = "اسم الشارع مطلوب";
    }

    if (step === 3) {
      if (!formData.nationalId) newErrors.nationalId = "الهوية الوطنية مطلوبة";
      if (!formData.businessLicense)
        newErrors.businessLicense = "رخصة العمل مطلوبة";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    // setCurrentStep((prev) => Math.min(prev + 1, totalSteps));
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, totalSteps));
      toast.info("تم إكمال الخطوة!", {
        description: "الانتقال إلى الخطوة التالية.",
      });
    }
  };

  const handlePrevious = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleFileUpload = (
    field: "nationalId" | "businessLicense",
    file: File | null
  ) => {
    if (file) {
      const validTypes = [
        "image/jpeg",
        "image/png",
        "image/jpg",
        "application/pdf",
      ];
      if (!validTypes.includes(file.type)) {
        toast.error("نوع الملف غير صحيح", {
          description: "يرجى رفع ملف صورة (JPG, PNG) أو PDF.",
        });
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        // حد 5 ميجابايت
        toast.error("الملف كبير جداً", {
          description: "يرجى رفع ملف أصغر من 5 ميجابايت.",
        });
        return;
      }
      console.log(file);
      setFormData((prev) => ({ ...prev, [field]: file }));
      toast.success("تم رفع الملف بنجاح!", {
        description: `تم رفع ${file.name}.`,
      });
    }
  };

  const handleSubmit = useCallback(
    async (value: FormData) => {
      let result: { success: boolean; error?: string } | undefined = undefined;

      console.log("Form submitted:", value);

      const fullName = formData.fullName.split(" ");
      const firstName = fullName[0];
      const lastName = fullName[1];

      console.log(firstName, lastName);

      result = await createVendor({
        firstName: firstName,
        lastName: lastName,
        business_name: formData.businessName,
        phone: formData.phone,
        city: formData.city,
        district: formData.district,
        street_name: formData.streetName,
        description: formData.businessDescription,
        email: formData.email,
        password: formData.password,
        national_id_image_url: formData.nationalId?.name || "",
        license_document_url: formData.businessLicense?.name || "",
      });

      if (result?.success) {
        toast.success("تم إنشاء الخدمة بنجاح");
      } else {
        toast.error("حدث خطأ أثناء إنشاء الخدمة", {
          description: result?.error,
        });
      }

      console.log("Form submitted:", value);
    },
    [formData]
  );

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-primary mb-2">
                المعلومات الأساسية
              </h2>
              <p className="text-muted-foreground">لنبدأ ببياناتك الشخصية</p>
            </div>

            <div className="space-y-4">
              <FormField
                icon={User}
                label="الاسم الكامل *"
                type="text"
                id="fullName"
                placeholder="أدخل اسمك الكامل"
                value={formData.fullName}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    fullName: e,
                  }))
                }
                error={errors.fullName}
              />

              <FormField
                icon={Mail}
                label="البريد الإلكتروني *"
                type="email"
                id="email"
                placeholder="أدخل بريدك الإلكتروني"
                value={formData.email}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    email: e,
                  }))
                }
                error={errors.email}
              />

              <FormField
                icon={Phone}
                label="رقم الهاتف *"
                type="text"
                id="phone"
                placeholder="أدخل رقم هاتفك"
                value={formData.phone}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    phone: e,
                  }))
                }
                error={errors.phone}
              />

              <FormField
                icon={Lock}
                label="كلمة المرور *"
                type={"password"}
                id="password"
                placeholder="أنشئ كلمة مرور"
                value={formData.password}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    password: e,
                  }))
                }
                error={errors.password}
              />

              <FormField
                icon={Lock}
                label="تأكيد كلمة المرور *"
                type={"password"}
                id="confirmPassword"
                placeholder="أعد إدخال كلمة المرور"
                value={formData.confirmPassword}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    confirmPassword: e,
                  }))
                }
                error={errors.confirmPassword}
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-muted-foreground mb-2">
                تفاصيل النشاط التجاري
              </h2>
              <p className="text-muted-foreground">أخبرنا عن نشاطك التجاري</p>
            </div>

            <div className="space-y-4">
              <FormField
                icon={Building2}
                label="اسم النشاط التجاري *"
                type="text"
                id="businessName"
                placeholder="أدخل اسم نشاطك التجاري"
                value={formData.businessName}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    businessName: e,
                  }))
                }
                error={errors.businessName}
              />

              <div className="space-y-2">
                <Label
                  htmlFor="businessDescription"
                  className="text-sm font-medium text-muted-foreground"
                >
                  وصف النشاط التجاري *
                </Label>
                <div className="relative">
                  <FileText className="absolute right-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Textarea
                    id="businessDescription"
                    placeholder="اوصف خدماتك وما يميز نشاطك التجاري"
                    className="pr-10 min-h-[100px] text-right"
                    value={formData.businessDescription}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        businessDescription: e.target.value,
                      }))
                    }
                  />
                </div>
                {errors.businessDescription && (
                  <p className="text-sm text-red-500 text-right">
                    {errors.businessDescription}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label
                    htmlFor="city"
                    className="text-sm font-medium text-muted-foreground"
                  >
                    المدينة *
                  </Label>
                  <Select
                    value={formData.city}
                    onValueChange={(value) => {
                      setFormData((prev) => ({
                        ...prev,
                        city: value,
                        district: "",
                      }));
                    }}
                  >
                    <SelectTrigger className="text-right w-full">
                      <SelectValue placeholder="اختر مدينتك" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.keys(locationData).map((city) => (
                        <SelectItem
                          key={city}
                          value={city}
                          className="text-right"
                        >
                          {city}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.city && (
                    <p className="text-sm text-red-500 text-right">
                      {errors.city}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="district"
                    className="text-sm font-medium text-muted-foreground"
                  >
                    الحي *
                  </Label>
                  <Select
                    value={formData.district}
                    onValueChange={(value) =>
                      setFormData((prev) => ({ ...prev, district: value }))
                    }
                    disabled={!formData.city}
                  >
                    <SelectTrigger className="text-right w-full">
                      <SelectValue placeholder="اختر الحي" />
                    </SelectTrigger>
                    <SelectContent>
                      {formData.city &&
                        locationData[
                          formData.city as keyof typeof locationData
                        ]?.map((district) => (
                          <SelectItem
                            key={district}
                            value={district}
                            className="text-right"
                          >
                            {district}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                  {errors.district && (
                    <p className="text-sm text-red-500 text-right">
                      {errors.district}
                    </p>
                  )}
                </div>
              </div>

              <FormField
                icon={MapPin}
                label="اسم الشارع *"
                type="text"
                id="streetName"
                placeholder="أدخل اسم الشارع"
                value={formData.streetName}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    streetName: e,
                  }))
                }
                error={errors.streetName}
              />
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-muted-foreground mb-2">
                رفع المستندات
              </h2>
              <p className="text-muted-foreground">
                يرجى رفع المستندات المطلوبة
              </p>
              <div className="mt-2 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                <p className="text-sm text-amber-800">
                  📄 يجب أن تكون الملفات واضحة وبصيغة صورة أو PDF (حد أقصى 5
                  ميجابايت لكل ملف)
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <FileUploadField
                id="nationalId"
                label="الهوية الوطنية *"
                file={formData.nationalId}
                onChange={(file) => handleFileUpload("nationalId", file)}
                error={errors.nationalId}
              />

              <FileUploadField
                id="businessLicense"
                label="رخصة العمل أو مستند العمل *"
                file={formData.businessLicense}
                onChange={(file) => handleFileUpload("businessLicense", file)}
                error={errors.businessLicense}
              />
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-muted-foreground mb-2">
                مراجعة وإرسال
              </h2>
              <p className="text-muted-foreground">
                يرجى مراجعة معلوماتك قبل الإرسال
              </p>
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center justify-start">
                    <span className="ml-2">المعلومات الشخصية</span>
                    <User className="h-5 w-5 text-amber-600" />
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InfoItem label="الاسم الكامل" value={formData.fullName} />
                    <InfoItem
                      label="البريد الإلكتروني"
                      value={formData.email}
                    />
                    <InfoItem label="الهاتف" value={formData.phone} />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center justify-start">
                    <span className="ml-2">معلومات النشاط التجاري</span>
                    <Building2 className="h-5 w-5 text-amber-600" />
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <InfoItem
                    label="اسم النشاط التجاري"
                    value={formData.businessName}
                  />
                  <InfoItem
                    label="الوصف"
                    value={formData.businessDescription}
                  />
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <InfoItem label="الحي" value={formData.district} />
                    <InfoItem label="المدينة" value={formData.city} />
                    <InfoItem label="الشارع" value={formData.streetName} />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center justify-start">
                    <span className="ml-2">المستندات</span>
                    <FileText className="h-5 w-5 text-amber-600" />
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2 justify-start">
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">
                          الهوية الوطنية
                        </p>
                        <p className="font-medium text-sm">
                          {formData.nationalId?.name}
                        </p>
                      </div>
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    </div>
                    <div className="flex items-center space-x-2 justify-start">
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">
                          رخصة العمل
                        </p>
                        <p className="font-medium text-sm">
                          {formData.businessLicense?.name}
                        </p>
                      </div>
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-start space-x-2 justify-start">
                  <p className="text-sm text-blue-800 text-right">
                    سيتم مراجعة طلبك خلال 24 ساعة من قبل فريق الإدارة. ستتلقى
                    إشعاراً عبر البريد الإلكتروني بمجرد الموافقة على حسابك.
                  </p>
                  <div className="flex-shrink-0">
                    <div className="h-5 w-5 bg-blue-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">ℹ</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background py-8 px-4" dir="rtl">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          {/* <div className="flex justify-center gap-2 md:justify-start">
            <Link href="/" className="flex items-center gap-2 font-medium">
              مورد
              <div className="flex h-6 w-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <GalleryVerticalEnd className="size-4" />
              </div>
            </Link>
          </div> */}
          <h1 className="text-3xl font-bold text-primary mb-2">
            انضم إلى مورد
          </h1>
          <p className="text-muted-foreground">
            سجل كمقدم خدمات و عروض 
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">
              {Math.round(progress)}% مكتمل
            </span>
            <span className="text-sm font-medium text-muted-foreground">
              الخطوة {currentStep} من {totalSteps}
            </span>
          </div>
          <Progress value={progress} className="h-2" dir="rtl" />

          {/* Step indicators */}
          <div className="flex justify-between mt-4">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="flex flex-col items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    step < currentStep
                      ? "bg-green-500 text-white"
                      : step === currentStep
                      ? "bg-amber-500 text-white"
                      : "bg-gray-200 text-muted-foreground"
                  }`}
                >
                  {step < currentStep ? (
                    <CheckCircle className="h-4 w-4" />
                  ) : (
                    step
                  )}
                </div>
                <span className="text-xs text-muted-foreground mt-1">
                  {step === 1 && "أساسية"}
                  {step === 2 && "تجارية"}
                  {step === 3 && "مستندات"}
                  {step === 4 && "مراجعة"}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Form Card */}
        <Card className="shadow-lg border-0">
          <CardContent className="p-8">
            {renderStep()}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8 pt-6 border-t">
              {currentStep < totalSteps ? (
                <Button
                  type="button"
                  onClick={handleNext}
                  className="px-6 bg-primary transition-all duration-300 hover:bg-primary/90"
                >
                  الخطوة التالية
                </Button>
              ) : (
                <Button
                  type="button"
                  onClick={() => handleSubmit(formData)}
                  className="px-8 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
                >
                  إرسال الطلب
                </Button>
              )}

              <Button
                type="button"
                variant="outline"
                onClick={handlePrevious}
                disabled={currentStep === 1}
                className="px-6 bg-transparent"
              >
                السابق
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-muted-foreground">
          <p>
            لديك حساب بالفعل؟
            <a
              href="/sign-in"
              className="text-amber-600 hover:text-amber-700 font-medium"
            >
              سجل دخول من هنا
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

const InfoItem = ({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) => (
  <div className="text-right">
    <p className="text-sm ">{label}</p>
    <p className="font-medium text-muted-foreground">{value}</p>
  </div>
);
