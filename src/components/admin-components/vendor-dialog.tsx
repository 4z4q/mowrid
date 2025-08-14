"use client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { useState } from "react";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import { updateVendorStatus } from "@/database/actions/vendor-action";

export function VendorApprovalDialog({
  firstName,
  lastName,
  email,
  phone,
  business_name,
  city,
  district,
  street_name,
  description,
  national_id_image_url,
  license_document_url,
  category_id,
  children,
  id,
}: RegisterVendorInput & { children: React.ReactNode; id: string }) {
  const [open, setOpen] = useState(false);
  const [action, setAction] = useState<"approved" | "rejected" | null>(null);
  const [isPending, setIsPending] = useState(false);

  const handleUpdate = async (newStatus: "approved" | "rejected") => {
    try {
      setIsPending(true);
      setAction(newStatus);

      const result = await updateVendorStatus(id, newStatus);

      if (result.success) {
        toast.success(
          newStatus === "approved"
            ? "تمت الموافقة على المزود!"
            : "تم رفض طلب المزود!"
        );
        setOpen(false);
      } else {
        toast.error(result.error || "فشل التحديث");
      }
    } catch (error) {
      toast.error("حدث خطأ أثناء تحديث حالة المزود");
    } finally {
      setIsPending(false);
      setAction(null);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader className="mt-3">
          <DialogTitle className="text-right text-lg font-bold">
            مراجعة طلب تسجيل مزود
          </DialogTitle>
          <DialogDescription className="text-right text-gray-600">
            راجع تفاصيل المزود قبل اتخاذ القرار
          </DialogDescription>
        </DialogHeader>

        <div className="rounded-lg border p-4 shadow-sm">
          <div className="font-semibold text-lg text-primary mb-2">
            {business_name}
          </div>

          <Separator className="my-2" />

          <div className="space-y-3 mt-4 text-sm">
            <DetailRow label="الاسم" value={`${firstName} ${lastName}`} />
            <DetailRow label="البريد الإلكتروني" value={email} />
            <DetailRow label="رقم الهاتف" value={phone} />
            <DetailRow label="المدينة" value={city} />
            <DetailRow label="الحي" value={district} />
            <DetailRow label="اسم الشارع" value={street_name} />
            <DetailRow label="الوصف" value={description} />
            <DetailRow
              label="التصنيف"
              value={category_id?.toString() ?? "غير محدد"}
            />
            <DetailRow
              label="صورة الهوية"
              value={
                national_id_image_url ? (
                  <a
                    href={national_id_image_url}
                    target="_blank"
                    className="text-blue-600 underline"
                  >
                    عرض الصورة
                  </a>
                ) : (
                  "غير مرفقة"
                )
              }
            />
            <DetailRow
              label="رخصة النشاط"
              value={
                license_document_url ? (
                  <a
                    href={license_document_url}
                    target="_blank"
                    className="text-blue-600 underline"
                  >
                    عرض المستند
                  </a>
                ) : (
                  "غير مرفقة"
                )
              }
            />
          </div>

          <div className="mt-6 flex justify-between gap-2">
            <Button
              variant="outline"
              onClick={() => setOpen(false)}
              disabled={isPending}
            >
              إغلاق
            </Button>
            <div className="flex gap-2">
              <Button
                variant="destructive"
                onClick={() => handleUpdate("rejected")}
                disabled={isPending}
              >
                {isPending && action === "rejected" ? "جاري الرفض..." : "رفض"}
              </Button>
              <Button
                onClick={() => handleUpdate("approved")}
                disabled={isPending}
              >
                {isPending && action === "approved"
                  ? "جاري الموافقة..."
                  : "موافقة"}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

const DetailRow = ({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) => (
  <div className="flex flex-row justify-between items-center gap-2">
    <div className="font-medium text-gray-700">{label}</div>
    <div className="text-muted-foreground break-words max-w-[300px] text-left">
      {value}
    </div>
  </div>
);
