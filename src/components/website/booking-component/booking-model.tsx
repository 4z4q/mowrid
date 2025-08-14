"use client";
import { useState, useCallback, useMemo, useEffect } from "react";
import { CalendarIcon, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { format, isPast, isToday } from "date-fns";
import {
  useForm,
  SubmitHandler,
  FieldValues,
  UseFormReturn,
  DefaultValues,
  Path,
} from "react-hook-form";
import { Calendar } from "@/components/ui/calendar";
import { ar, arSA } from "date-fns/locale";
import { ZodType } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { memo } from "react";
import { Checkmark } from "@/components/shared/currency-transfer";
import { bookingSchema } from "@/lib/validation";
import { Separator } from "@/components/ui/separator";
import { getCategoryNameInArabic } from "@/utils/utils";
import {  createBooking } from "@/database/actions/booking-action";

const API_ENDPOINTS = {
  CHECK_AUTH: "/api/check-auth",
};

const TOAST_MESSAGES = {
  LOGIN_REQUIRED: "يجب تسجيل الدخول قبل الحجز",
  SUBMIT_ERROR: "حدث خطأ أثناء الحجز",
  DATE_INVALID: "لا يمكن اختيار تاريخ في الماضي",
  PHONE_INVALID: "رقم الهاتف يجب أن يبدأ بـ 7 ويتكون من 9 أرقام",
  SUCCESS: "تم تأكيد الحجز بنجاح!",
};

interface Props<T extends FieldValues> {
  defaultValues: T;
  serviceName: string;
  servicePrice: string;
  serviceType: string;
  serviceId: string;
  children: React.ReactNode;
  userInfo?: {
    id: string;
    name: string;
    phone: string;
    email: string;
  };
}

const FIELD_NAMES: Record<string, string> = {
  serviceId: "معرف الخدمة",
  date: "التاريخ",
  timeSlot: "الوقت",
  customerName: "الاسم الكامل",
  customerPhone: "رقم الهاتف",
  customerEmail: "البريد الإلكتروني",
  specialRequests: "طلبات خاصة",
  paymentMethod: "طريقة الدفع",
};

const FIELD_TYPES: Record<string, string> = {
  serviceId: "hidden",
  date: "date",
  timeSlot: "slot",
  customerName: "text",
  customerPhone: "tel",
  customerEmail: "email",
  specialRequests: "textarea",
  paymentMethod: "radio",
};

const timeSlots = [
  "9:00 صباحاً",
  "10:00 صباحاً",
  "11:00 صباحاً",
  "12:00 ظهراً",
  "1:00 مساءً",
  "2:00 مساءً",
  "3:00 مساءً",
  "4:00 مساءً",
  "5:00 مساءً",
  "6:00 مساءً",
  "7:00 مساءً",
  "8:00 مساءً",
];

// Memoized DialogFooterButtons component
const DialogFooterButtons = memo(
  ({
    onNext,
    onBack,
    isSubmitting,
    nextDisabled,
    backDisabled,
    submitLabel = "التالي",
  }: {
    onNext?: () => void;
    onBack?: () => void;
    isSubmitting?: boolean;
    nextDisabled?: boolean;
    backDisabled?: boolean;
    submitLabel?: string;
  }) => (
    <DialogFooter className="flex flex-row-reverse sm:justify-between">
      {onNext && (
        <Button
          onClick={onNext}
          disabled={nextDisabled || isSubmitting}
          aria-label={submitLabel}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="ml-2 h-4 w-4 animate-spin" />
              جاري التأكيد...
            </>
          ) : (
            submitLabel
          )}
        </Button>
      )}
      {onBack && (
        <Button
          variant="outline"
          onClick={onBack}
          disabled={isSubmitting || backDisabled}
          aria-label="السابق"
        >
          السابق
        </Button>
      )}
    </DialogFooter>
  )
);
DialogFooterButtons.displayName = "DialogFooterButtons";

const BookingModal = <T extends FieldValues>({
  serviceName,
  servicePrice,
  serviceType,
  serviceId,
  children,
  userInfo,
  defaultValues,
}: Props<T>) => {
  const [step, setStep] = useState(1);
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();
  const form: UseFormReturn<T> = useForm({
    resolver: zodResolver(bookingSchema as unknown as ZodType<T>),
    defaultValues: defaultValues as DefaultValues<T>,
  });

  // const [bookedDatesList, setBookedDatesList] = useState<Date[]>([]);

  useEffect(() => {
    const fetchBookedDates = async () => {
      // const data = await bookedDates(serviceId);
      // setBookedDatesList(data.map((d) => new Date(d.startDate)));
      // console.log("Booked dates for service:", serviceId, data);
    };

    fetchBookedDates();
  }, [serviceId]);

  // Memoize stepFields to avoid recalculation
  const stepFields: Record<number, string[]> = useMemo(
    () => ({
      1: ["date", "timeSlot"],
      2: ["customerName", "customerEmail", "customerPhone", "specialRequests"],
      3: ["paymentMethod"],
    }),
    []
  );

  const handleDialogChange = useCallback(
    async (open: boolean) => {

      if (open) {
        try {
          const response = await fetch(API_ENDPOINTS.CHECK_AUTH);
          if (!response.ok) {
            toast.info(TOAST_MESSAGES.LOGIN_REQUIRED, {
              action: {
                label: "تسجيل الدخول",
                onClick: () =>
                  router.push(
                    `/sign-in?callbackUrl=${encodeURIComponent(
                      window.location.pathname
                    )}`
                  ),
              },
            });
            return;
          }
        } catch {
          toast.error(TOAST_MESSAGES.SUBMIT_ERROR, {
            description: "فشل التحقق من تسجيل الدخول. حاول مرة أخرى.",
          });
          return;
        }
      }

      setIsOpen(open);
      if (!open) {
        setTimeout(() => {
          setStep(1);
          form.reset();
        }, 300);
      }
    },
    [router, form]
  );

  const handleSubmit: SubmitHandler<T> = useCallback(
    async (data) => {
      setIsSubmitting(true);
      try {
        // Validate date (no past dates)
        if (
          data.date?.from &&
          isPast(data.date.from) &&
          !isToday(data.date.from)
        ) {
          toast.error(TOAST_MESSAGES.DATE_INVALID);
          form.setError("date" as Path<T>, {
            message: TOAST_MESSAGES.DATE_INVALID,
          });
          return;
        }

        // Validate phone number (Yemen format: starts with 7, 9 digits)
        const cleanedPhone = data.customerPhone.replace(/\s+/g, "");
        const phoneRegex = /^7[01378][0-9]{7}$/; // Regex for yemen phone numbers starting with 7, followed by 8 digits
        if (cleanedPhone && !phoneRegex.test(cleanedPhone)) {
          toast.error(TOAST_MESSAGES.PHONE_INVALID);
          form.setError("customerPhone" as Path<T>, {
            message: TOAST_MESSAGES.PHONE_INVALID,
          });
          return;
        }

        // console.log("Submitting booking data:", data);

        const result = await createBooking({
          customer_phone: cleanedPhone,
          customer_id: userInfo?.id,
          service_id: serviceId,
          total_price: servicePrice,
          payment_method: data.paymentMethod,
          start_date: data.date.from.toISOString().split("T")[0],
          end_date: data.date?.to || undefined,
          timeSlot: data.timeSlot,
        });

        if (result?.success) {
          setStep(4); // Move to confirmation step
          setTimeout(() => {
            setStep(1); // Reset step after 5 seconds
          }, 50000);
        } else {
          // Detailed error message
          toast.error("حدث خطأ", {
            description:
              result.error ??
              "فشل إتمام الحجز. تحقق من البيانات وحاول مرة أخرى.",
          });
        }
      } catch {
        toast.error("حدث خطأ", {
          description: "فشل إتمام الحجز. حاول مرة أخرى لاحقًا.",
        });
      } finally {
        setIsSubmitting(false);
      }
    },
    [form, serviceId, servicePrice, userInfo?.id]
  );

  const handleNext = () => {
    const fields = stepFields[step];
    form.trigger(fields as Path<T>[]).then((isValid) => {
      // form.clearErrors();
      if (isValid) setStep((prev) => prev + 1);
    });
  };

  const handleBack = () => setStep((prev) => prev - 1);

  return (
    <Dialog open={isOpen} onOpenChange={handleDialogChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent
        className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto"
        aria-describedby="dialog-description"
      >
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-6"
            role="form"
            aria-label="نموذج حجز الخدمة"
          >
            {step === 1 && (
              <>
                <DialogHeader className="mt-3">
                  <DialogTitle className="text-right">
                    اختر موعد الحجز
                  </DialogTitle>
                  <DialogDescription
                    id="dialog-description"
                    className="text-right"
                  >
                    حدد التاريخ والوقت المناسب لحجز {serviceName}
                  </DialogDescription>
                </DialogHeader>
                {stepFields[1].map((field) => (
                  <FormField
                    key={field}
                    control={form.control}
                    name={field as Path<T>}
                    render={({ field: formField }) => (
                      <FormItem className="grid gap-2">
                        <FormLabel className="text-right">
                          {FIELD_NAMES[field as keyof typeof FIELD_NAMES] ||
                            field}
                        </FormLabel>
                        <FormControl>
                          {FIELD_TYPES[field as keyof typeof FIELD_TYPES] ===
                          "date" ? (
                            <Popover modal>
                              <PopoverTrigger asChild>
                                <Button
                                  variant="outline"
                                  className={cn(
                                    "w-full justify-start text-right font-normal",
                                    !formField.value?.from &&
                                      "text-muted-foreground"
                                  )}
                                  aria-label="اختر التاريخ"
                                >
                                  <CalendarIcon className="ml-2 h-4 w-4" />
                                  {formField.value?.from ? (
                                    format(formField.value.from, "PPP", {
                                      locale: ar,
                                    })
                                  ) : (
                                    <span>اختر التاريخ</span>
                                  )}
                                </Button>
                              </PopoverTrigger>
                              <PopoverContent
                                className="w-auto p-0"
                                align="center"
                              >
                                <Calendar
                                  locale={arSA}
                                  dir="rtl"
                                  mode="single"
                                  selected={formField.value?.from}
                                  onSelect={(date) =>
                                    formField.onChange({
                                      from: date,
                                      to: undefined,
                                    })
                                  }
                                  // disabled={(date) =>
                                  //   (isPast(date) && !isToday(date)) ||
                                  //   bookedDatesList.some((d) =>
                                  //     isSameDay(d, date)
                                  //   )
                                  // }
                                  // modifiers={{
                                  //   booked: bookedDatesList,
                                  // }}
                                  modifiersClassNames={{
                                    booked:
                                      "bg-green-100 text-green-800 font-bold rounded-md border-green-300",
                                  }}
                                  className="w-[300px]"
                                  aria-label="تقويم اختيار التاريخ"
                                />
                              </PopoverContent>
                            </Popover>
                          ) : FIELD_TYPES[field as keyof typeof FIELD_TYPES] ===
                            "slot" ? (
                            <div
                              className="grid grid-cols-3 gap-2"
                              role="radiogroup"
                              aria-label="اختيار الوقت"
                            >
                              {timeSlots.map((slot) => (
                                <Button
                                  key={slot}
                                  type="button"
                                  variant={
                                    formField.value === slot
                                      ? "default"
                                      : "outline"
                                  }
                                  className="text-center"
                                  onClick={() => {
                                    formField.onChange(
                                      formField.value === slot ? "" : slot
                                    );
                                  }}
                                  aria-label={`اختر وقت ${slot}`}
                                  role="radio"
                                  aria-checked={formField.value === slot}
                                >
                                  {slot}
                                </Button>
                              ))}
                            </div>
                          ) : null}
                        </FormControl>
                        <FormMessage role="alert" />
                      </FormItem>
                    )}
                  />
                ))}
                <DialogFooterButtons
                  onNext={handleNext}
                  nextDisabled={isSubmitting}
                  submitLabel="التالي"
                />
              </>
            )}

            {step === 2 && (
              <>
                <DialogHeader className="mt-3">
                  <DialogTitle className="text-right">
                    معلومات الحجز
                  </DialogTitle>
                  <DialogDescription
                    id="dialog-description"
                    className="text-right"
                  >
                    أدخل معلوماتك الشخصية لإتمام الحجز
                  </DialogDescription>
                </DialogHeader>
                {stepFields[2].map((field) => (
                  <FormField
                    key={field}
                    control={form.control}
                    name={field as Path<T>}
                    render={({ field: formField }) => (
                      <FormItem className="grid gap-2 ">
                        <FormLabel className="text-right">
                          {field === "specialRequests"
                            ? `${
                                FIELD_NAMES[field as keyof typeof FIELD_NAMES]
                              } (اختياري)`
                            : FIELD_NAMES[field as keyof typeof FIELD_NAMES] ||
                              field}
                        </FormLabel>
                        <FormControl>
                          {FIELD_TYPES[field as keyof typeof FIELD_TYPES] ===
                          "textarea" ? (
                            <Textarea
                              {...formField}
                              placeholder={`أدخل ${FIELD_NAMES[
                                field as keyof typeof FIELD_NAMES
                              ].toLowerCase()}`}
                              disabled={userInfo && field in userInfo}
                              aria-label={
                                FIELD_NAMES[field as keyof typeof FIELD_NAMES]
                              }
                            />
                          ) : (
                            <Input
                              dir="rtl"
                              {...formField}
                              type={
                                FIELD_TYPES[field as keyof typeof FIELD_TYPES]
                              }
                              placeholder={`أدخل ${FIELD_NAMES[
                                field as keyof typeof FIELD_NAMES
                              ].toLowerCase()}`}
                              disabled={
                                !!userInfo &&
                                Boolean(
                                  (field === "customerName" && userInfo.name) ||
                                    (field === "customerPhone" &&
                                      userInfo.phone) ||
                                    (field === "customerEmail" &&
                                      userInfo.email)
                                )
                              }
                              value={
                                (userInfo &&
                                  ((field === "customerName" &&
                                    userInfo.name) ||
                                    (field === "customerPhone" &&
                                      userInfo.phone) ||
                                    (field === "customerEmail" &&
                                      userInfo.email))) ||
                                formField.value
                              }
                              onChange={(e) =>
                                formField.onChange(e.target.value)
                              }
                              aria-label={
                                FIELD_NAMES[field as keyof typeof FIELD_NAMES]
                              }
                            />
                          )}
                        </FormControl>
                        <FormMessage role="alert" />
                      </FormItem>
                    )}
                  />
                ))}
                <DialogFooterButtons
                  onNext={handleNext}
                  onBack={handleBack}
                  nextDisabled={isSubmitting}
                  backDisabled={isSubmitting}
                  submitLabel="التالي"
                />
              </>
            )}

            {step === 3 && (
              <>
                <DialogHeader className="mt-3">
                  <DialogTitle className="text-right">تأكيد الحجز</DialogTitle>
                  <DialogDescription
                    id="dialog-description"
                    className="text-right"
                  >
                    راجع تفاصيل الحجز قبل التأكيد
                  </DialogDescription>
                </DialogHeader>
                <div className="rounded-lg border p-4">
                  <div className="flex justify-between items-center mb-4">
                    <div className="font-semibold text-lg">{serviceName}</div>
                    <div className="font-semibold text-lg">
                      {servicePrice} ﷼
                    </div>
                  </div>

                  <Separator className="my-2" />

                  <div className="space-y-4 mt-4 text-sm">
                    {/* التاريخ */}
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                      <div className="font-medium">التاريخ:</div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <span>
                          {form.getValues()?.date?.from
                            ? form.getValues().date.to
                              ? `${format(form.getValues().date.from, "PPP", {
                                  locale: ar,
                                })} - ${format(
                                  form.getValues().date.to,
                                  "PPP",
                                  { locale: ar }
                                )}`
                              : format(form.getValues().date.from, "PPP", {
                                  locale: ar,
                                })
                            : "لم يتم تحديد التاريخ"}
                        </span>
                      </div>
                    </div>

                    {/* الوقت */}
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                      <div className="font-medium">الوقت:</div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <span>
                          {form.getValues()?.timeSlot
                            ? form.getValues().timeSlot
                            : "لم يتم تحديد الوقت"}
                        </span>
                      </div>
                    </div>

                    {/* نوع الخدمة */}
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                      <div className="font-medium">نوع الخدمة:</div>
                      <div className="text-muted-foreground">
                        {getCategoryNameInArabic(serviceType)}
                      </div>
                    </div>

                    {/* معلومات العميل */}
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                      <div className="font-medium">الاسم:</div>
                      <div className="text-muted-foreground">
                        {form.getValues()?.customerName ||
                          userInfo?.name ||
                          "غير محدد"}
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                      <div className="font-medium">رقم الهاتف:</div>
                      <div className="text-muted-foreground">
                        {form.getValues()?.customerPhone ||
                          userInfo?.phone ||
                          "غير محدد"}
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                      <div className="font-medium">البريد الإلكتروني:</div>
                      <div className="text-muted-foreground">
                        {form.getValues()?.customerEmail ||
                          userInfo?.email ||
                          "غير محدد"}
                      </div>
                    </div>
                    {form.getValues()?.specialRequests && (
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                        <div className="font-medium">طلبات خاصة:</div>
                        <div className="text-muted-foreground">
                          {form.getValues().specialRequests}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {stepFields[3].map((field) => (
                  <FormField
                    key={field}
                    control={form.control}
                    name={field as Path<T>}
                    render={({ field: formField }) => (
                      <FormItem className="grid gap-2">
                        <FormLabel className="text-right">
                          {FIELD_NAMES[field as keyof typeof FIELD_NAMES] ||
                            field}
                        </FormLabel>
                        <FormControl>
                          <RadioGroup
                            value={formField.value}
                            onValueChange={formField.onChange}
                            className="flex flex-col space-y-2"
                            aria-label="اختيار طريقة الدفع"
                          >
                            <div className="flex items-center justify-end space-x-2 space-x-reverse">
                              <Label
                                htmlFor="card"
                                className="font-normal mr-1"
                              >
                                تحويل بنكي عبر بنك الكريمي
                              </Label>
                              <RadioGroupItem
                                value="card"
                                id="card"
                                aria-label="تحويل بنكي"
                              />
                            </div>
                            <div className="flex items-center justify-end space-x-2 space-x-reverse">
                              <Label
                                htmlFor="cash"
                                className="font-normal mr-1"
                              >
                                الدفع عند الاستلام
                              </Label>
                              <RadioGroupItem
                                value="cash"
                                id="cash"
                                aria-label="الدفع عند الاستلام"
                              />
                            </div>
                          </RadioGroup>
                        </FormControl>
                        <p className="text-sm text-gray-600">
                          {formField.value === "card"
                            ? "يرجى الدفع إلى الحساب [رقم الحساب] وإرسال صورة الإيصال على واتساب [رقم] خلال  ساعة."
                            : "يرجى الحضور إلى [الموقع] خلال  ساعة لتأكيد الحجز وإتمام الدفع."}
                        </p>
                        <FormMessage role="alert" />
                      </FormItem>
                    )}
                  />
                ))}
                <DialogFooterButtons
                  onNext={form.handleSubmit(handleSubmit)}
                  onBack={handleBack}
                  isSubmitting={isSubmitting}
                  backDisabled={isSubmitting}
                  submitLabel="تأكيد الحجز"
                />
              </>
            )}

            {step === 4 && (
              <>
                <DialogHeader className="mt-3">
                  <DialogTitle className="text-center">
                    تم تأكيد الحجز بنجاح!
                  </DialogTitle>
                  {/* <DialogDescription
                    id="dialog-description"
                    className="text-center"
                  >
                    شكرًا لحجزك {serviceName}. ستتلقى تأكيدًا عبر البريد
                    الإلكتروني.
                  </DialogDescription> */}
                </DialogHeader>

                <div className=" flex flex-col items-center justify-center">
                  <div className="rounded-full p-3 mb-4">
                    <Checkmark />
                  </div>

                  <div className="text-sm text-center text-yellow-600 bg-yellow-100 p-3 rounded-lg mb-4 border border-yellow-300">
                    لضمان حجزك، يجب التأكيد خلال ساعة، وإلا سيتم إلغاء الحجز
                    تلقائيًا.
                  </div>
                  <p className="text-center text-sm mb-4">
                    يمكنك أيضًا زيارة صفحة تأكيد الحجز الخاصة بك من خلال الرابط
                    التالي:
                  </p>

                  <div className="w-full text-center text-blue-600 underline break-words text-sm ">
                    https://lahthat.com/confirm/123456
                  </div>
                </div>

                <DialogFooter>
                  <Button
                    onClick={() => setIsOpen(false)}
                    className="w-full"
                    aria-label="إغلاق النافذة"
                  >
                    إغلاق
                  </Button>
                </DialogFooter>
              </>
            )}
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default BookingModal;
