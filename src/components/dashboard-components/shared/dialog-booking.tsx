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
import { formatCurrency } from "@/utils/utils";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import { updateBooking } from "@/database/actions/booking-action";
import { toast } from "sonner";
import { useState } from "react";

interface DialogData {
  id: string;
  children?: React.ReactNode;
  name?: string;
  serviceName: string;
  servicePrice: number;
  start_date?: Date | string;
  end_date?: Date | string;
  start_time?: string;
  customerEmail?: string;
  customerPhone?: string;
}

export function DialogDemo({
  children,
  id,
  name,
  serviceName,
  servicePrice,
  start_date,
  end_date,
  start_time,
  customerEmail,
  customerPhone,
}: DialogData) {
  const [open, setOpen] = useState(false);

  const [action, setAction] = useState<"confirmed" | "cancelled" | null>(null);
  const [isPending, setIsPending] = useState(false);

  const handleUpdate = async (newStatus: "confirmed" | "cancelled") => {
    try {
      setIsPending(true);
      setAction(newStatus);

      const result = await updateBooking(id, newStatus);

      if (result.success) {
        toast.success(
          newStatus === "confirmed" ? "تم تأكيد الحجز!" : "تم رفض الحجز!"
        );
        setOpen(false);
      } else {
        toast.error(result.error || "فشل التحديث");
      }
    } catch (error: any) {
      toast.error("حدث خطأ أثناء تحديث الحجز");
    } finally {
      setIsPending(false);
      setAction(null);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader className="mt-3">
          <DialogTitle className="text-right text-lg font-bold">
            تأكيد الحجز
          </DialogTitle>
          <DialogDescription className="text-right text-gray-600">
            راجع تفاصيل الحجز قبل التأكيد
          </DialogDescription>
        </DialogHeader>

        <div className="rounded-lg border p-4 shadow-sm">
          <div className="flex justify-between items-center mb-3">
            <div className="font-semibold text-lg text-primary">
              {serviceName}
            </div>
            <div className="font-semibold text-lg">
              {formatCurrency(servicePrice)}
            </div>
          </div>

          <Separator className="my-2" />

          <div className="space-y-4 mt-4 text-sm">
            <DetailRow
              label="التاريخ"
              value={
                start_date
                  ? end_date
                    ? `${format(new Date(start_date), "PPP", {
                        locale: ar,
                      })} - ${format(new Date(end_date), "PPP", {
                        locale: ar,
                      })}`
                    : format(new Date(start_date), "PPP", { locale: ar })
                  : "لم يتم تحديد التاريخ"
              }
            />
            <DetailRow
              label="الوقت"
              value={start_time ?? "لم يتم تحديد الوقت"}
            />
            <DetailRow label="نوع الخدمة" value={serviceName} />
            <DetailRow label="الاسم" value={name ?? "غير محدد"} />
            <DetailRow label="رقم الهاتف" value={customerPhone ?? "غير محدد"} />
            <DetailRow
              label="البريد الإلكتروني"
              value={customerEmail ?? "غير محدد"}
            />
          </div>

          <div className="mt-6 flex justify-between gap-2">
            <Button
              variant="outline"
              onClick={() => setOpen(false)}
              disabled={isPending}
            >
              إلغاء
            </Button>
            <div className="flex gap-2">
              <Button
                variant="destructive"
                onClick={() => handleUpdate("cancelled")}
                disabled={isPending}
              >
                {isPending && action === "cancelled"
                  ? "جاري الرفض..."
                  : "رفض الحجز"}
              </Button>
              <Button
                onClick={() => handleUpdate("confirmed")}
                disabled={isPending}
              >
                {isPending && action === "confirmed"
                  ? "جاري التأكيد..."
                  : "تأكيد الحجز"}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

const DetailRow = ({ label, value }: { label: string; value: string }) => (
  <div className="flex flex-row justify-between items-center gap-1">
    <div className="font-medium text-gray-700">{label}</div>
    <div className="text-muted-foreground break-words max-w-[200px] text-left">
      {value}
    </div>
  </div>
);
