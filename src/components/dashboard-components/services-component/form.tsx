"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  DefaultValues,
  FieldValues,
  Path,
  useForm,
  useWatch,
} from "react-hook-form";
import { ZodType } from "zod";
import { ArrowLeftIcon, Trash2, Upload } from "lucide-react";
import { toast } from "sonner";

// Components
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Utils
import {
  FIELD_GROUPS,
  getFieldMeta,
  loadFieldOptions,
} from "@/constants/serviceFields";
import { serviceSchema } from "@/lib/validation";
import { getCategoryNameInArabic } from "@/utils/utils";
import TagsInput from "@/components/shared/tags-input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import {
  createService,
  updateToService,
} from "@/database/actions/service-actions";
import { Checkbox } from "@/components/ui/checkbox";

interface ServiceFormProps<T extends FieldValues> {
  schema?: ZodType<T>;
  defaultValues: T;
  onSubmit?: (data: T) => Promise<{ success: boolean; error?: string }>;
  onDelete?: () => Promise<{ success: boolean; error?: string }>;
  type: "CREATE" | "EDIT";
}

export default function ServiceForm<T extends FieldValues>({
  type,
  schema = serviceSchema,
  defaultValues,
}: ServiceFormProps<T>) {
  const isEdit = type === "EDIT";
  const router = useRouter();

  // State management
  const [images, setImages] = useState<string[]>(defaultValues.images || []);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [fieldOptions, setFieldOptions] = useState<
    Awaited<ReturnType<typeof loadFieldOptions>>
  >({
    category_id: [],
    amenities: [],
  });

  // Form initialization
  const form = useForm<T>({
    resolver: zodResolver(schema),
    defaultValues: defaultValues as DefaultValues<T>,
  });

  const pricingUnit = useWatch({
    control: form.control,
    name: "pricing_unit" as Path<T>,
  });

  // Memoized field groups to prevent unnecessary re-renders
  const renderedFieldGroups = useMemo(
    () =>
      Object.entries(FIELD_GROUPS).map(([groupKey, group]) => (
        <Card key={groupKey} className="p-6 space-y-4 gap-4n ">
          <h2 className="text-xl font-semibold mb-4">{group.title}</h2>
          {group.fields.map((fieldName) => (
            <FormField
              key={fieldName}
              control={form.control}
              name={fieldName as Path<T>}
              render={({ field }) => renderField({ field, fieldName })}
            />
          ))}
        </Card>
      )),
    [form.control, fieldOptions, images]
  );

  // Load field options on mount
  useEffect(() => {
    const loadOptions = async () => {
      try {
        const options = await loadFieldOptions();
        setFieldOptions(options);
      } catch {
        toast.error("Failed to load form options");
      }
    };

    loadOptions();
  }, []);

  // Field renderer with memoization
  const renderField = useCallback(
    ({ field, fieldName }: { field: any; fieldName: string }) => {
      const meta = getFieldMeta(
        field.name as keyof typeof serviceSchema.shape,
        fieldOptions
      );

      const fieldComponent = () => {
        switch (meta.type) {
          case "images":
            return (
              <ImageGallery
                images={images}
                onRemove={removeImage}
                onUpload={handleImageUpload}
              />
            );

          case "textarea":
            return <Textarea {...field} placeholder={meta.placeholder} />;

          case "amenities":
            return (
              <div className="flex gap-3 flex-wrap w-full items-center justify-around sm:justify-start">
                {meta.options.map((option) => {
                  return (
                    <div
                      className="flex gap-2 flex-row items-center justify-between"
                      key={option.value}
                    >
                      <Checkbox
                        checked={field.value?.includes(option.value)}
                        onCheckedChange={(checked) => {
                          return checked
                            ? field.onChange([...field.value, option.value])
                            : field.onChange(
                                field.value.filter(
                                  (v: string) => v !== option.value
                                )
                              );
                        }}
                        value={field.value?.includes(option.value)}
                      >
                        {option.value}
                      </Checkbox>
                      <Label htmlFor={option.value}>{option.label}</Label>
                    </div>
                  );
                })}
              </div>
            );

          case "new_amenities":
            return <TagsInput {...field} placeholder={meta.placeholder} />;

          case "select":
          case "category_id":
            return (
              <Select
                onValueChange={(value) => {
                  // console.log("Selected value:", field);
                  field.onChange(value);
                }}
                value={field.value}
                defaultValue={field.value === undefined ? "" : field.value} // Ensure defaultValue is set correctly
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder={meta.placeholder} />
                </SelectTrigger>
                <SelectContent>
                  {meta.options.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {meta.type === "category_id"
                        ? getCategoryNameInArabic(option.label)
                        : option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            );

          case "booking_type":
            return (
              <RadioGroup
                value={field.value}
                onValueChange={field.onChange}
                defaultValue={field.value === undefined ? "" : field.value} // Ensure defaultValue is set correctly
              >
                <div className="flex items-center gap-3">
                  <RadioGroupItem value="hour" id="hour" />
                  <Label htmlFor="hour">لكل ساعة</Label>
                </div>
                <div className="flex items-center gap-3">
                  <RadioGroupItem value="day" id="day" />
                  <Label htmlFor="day">لكل يوم</Label>
                </div>
              </RadioGroup>
            );

          default:
            return (
              <Input
                {...field}
                placeholder={meta.placeholder}
                type={meta.type}
              />
            );
        }
      };

      return (
        <FormItem className="mb-2 w-full space-y-3">
          {meta.label ? <FormLabel>{meta.label}</FormLabel> : null}
          <FormControl>{fieldComponent()}</FormControl>
          <FormMessage />
        </FormItem>
      );
    },
    [fieldOptions, images, pricingUnit, form.control]
  );

  // Image handling
  const handleImageUpload = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      const MAX_SIZE_MB = 3;

      if (!files || files.length === 0) return;

      const isValid = Array.from(files).every(
        (file) => file.size < MAX_SIZE_MB * 1024 * 1024
      );

      if (!isValid) {
        toast.error("يجب ألا يتجاوز حجم الصور 5MB");
        return;
      }

      const newImages = Array.from(files).map((file) =>
        URL.createObjectURL(file)
      );
      console.log(newImages);
      form.setValue("images" as Path<T>, [...images, ...newImages]);
      setImages((prev) => [...prev, ...newImages]);
    },
    [form, images]
  );

  const removeImage = useCallback((index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  }, []);

  // Form submission
  const handleSubmit = useCallback(
    async (values: T) => {
      setIsSubmitting(true);

      try {
        console.log("Submitting form with values:", values);
        // console.log({ ...values, images: images });
        let result: { success: boolean; error?: string } | undefined =
          undefined;

        if (type === "EDIT") {
          console.log("Submitting form with values:", values);
          result = await updateToService({
            ...values,
            gallery: images,
            amenities: [],
          });
        }

        if (type === "CREATE") {
          console.log("Submitting form with values:", values);
          result = await createService({
            ...values,
            gallery: images,
          });
        }

        // const result = new Promise<{ success: boolean; error?: string }>(
        //   (resolve) => {
        //     setTimeout(() => {
        //       resolve({ success: true });
        //     }, 1000);
        //   }
        // );
        // Handle result...
        if (result?.success) {
          toast.success(
            isEdit ? "تم تحديث الخدمة بنجاح" : "تم إنشاء الخدمة بنجاح"
          );
        } else {
          toast.error("حدث خطأ أثناء إنشاء الخدمة", {
            description: result?.error,
          });
        }
      } finally {
        setIsSubmitting(false);
      }
    },
    [images, isEdit, type]
  );

  // Delete handler
  const handleCancelCreation = useCallback(() => {
    const confirmationMessage =
      "هل أنت متأكد أنك تريد إلغاء إنشاء هذه الخدمة؟ سيتم مسح جميع البيانات المدخلة.";

    if (!confirm(confirmationMessage)) return;

    setIsDeleting(true);
    try {
      form.reset(); // مسح بيانات النموذج
      router.push("/dashboard/services");
    } finally {
      setIsDeleting(false);
    }
  }, []);

  const handlePreview = useCallback(() => {
    toast("معاينة الخدمة", {
      description: "هذه معاينة للخدمة كما ستظهر للعملاء.",
    });
  }, []);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-8 ">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">
            {isEdit ? "تعديل الخدمة" : "إنشاء الخدمة"}
          </h1>

          <Button
            type="button"
            aria-label="Back"
            variant="ghost"
            className="space-x-1 text-gray-600 transition-all duration-300 font-bold"
            onClick={() => router.back()}
          >
            الرجوع <ArrowLeftIcon className="w-4 h-4" />
          </Button>
        </div>

        {renderedFieldGroups}

        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Button type="button" variant="outline" onClick={handlePreview}>
              معاينة
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              onClick={() => {
                handleSubmit(form.getValues());
              }}
            >
              {isSubmitting ? "جاري الحفظ..." : isEdit ? "تحديث" : "حفظ"}
            </Button>
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={handleCancelCreation}
            disabled={isDeleting}
          >
            {isDeleting ? "جاري الإلغاء..." : "إلغاء إنشاء الخدمة"}
          </Button>
        </div>
      </form>
    </Form>
  );
}

// Extracted ImageGallery component for better reusability and performance
const ImageGallery = ({
  images,
  onRemove,
  onUpload,
}: {
  images: string[];
  onRemove: (index: number) => void;
  onUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) => (
  <div className="mb-4">
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-4">
      {images.map((image, index) => (
        <div key={`${index}-${image}`} className="relative group">
          <Image
            src={image || "/placeholder.svg"}
            alt={`صورة الخدمة ${index + 1}`}
            width={300}
            height={200}
            className="rounded-md object-cover w-full h-40"
            priority={index < 3} // Only prioritize first few images
          />
          <button
            type="button"
            onClick={() => onRemove(index)}
            className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
            aria-label="حذف الصورة"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>

    <div className="mt-4">
      <label htmlFor="image-upload" className="cursor-pointer">
        <div className="border-2 border-dashed border-gray-300 rounded-md p-6 flex flex-col items-center justify-center">
          <Upload className="h-8 w-8 text-gray-400 mb-2" />
          <p className="text-sm text-gray-500">انقر لتحميل صور جديدة</p>
          <p className="text-xs text-gray-400 mt-1">
            PNG, JPG, GIF بحد أقصى 5MB
          </p>
        </div>
        <input
          id="image-upload"
          type="file"
          multiple
          accept="image/*"
          className="hidden"
          onChange={onUpload}
        />
      </label>
    </div>
  </div>
);
