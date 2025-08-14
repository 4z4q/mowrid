"use client";

import { useState } from "react";
import { AlertCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { deleteBooking } from "@/database/actions/booking-action";

interface CancelBookingDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  bookingId: string;
  name: string;
}

export function CancelBookingDialog({
  open,
  onOpenChange,
  name,
  bookingId,
}: CancelBookingDialogProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleCancel = async () => {
    setIsLoading(true);

    try {
      const result = await deleteBooking(bookingId);

      if (result.success) {
        toast.success("تم إلغاء الحجز", {
          description: `تم إلغاء حجزك مع ${name}.`,
        });

        onOpenChange(false); // إغلاق المودال
      } else {
        toast.error("فشل الإلغاء", {
          description: result.error || "حدث خطأ غير متوقع.",
        });
      }
    } catch {
      toast.error("فشل الإلغاء", {
        description: "حدث خطأ أثناء الاتصال بالخادم.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] text-right">
        <DialogHeader className="mt-3">
          <DialogTitle className="text-right">إلغاء الحجز</DialogTitle>
          <DialogDescription className="text-right">
            هل أنت متأكد أنك تريد إلغاء الحجز مع {name}؟
          </DialogDescription>
        </DialogHeader>

        <DialogDescription className="text-destructive border border-destructive/30 p-4 rounded-2xl relative">
          <AlertCircle className="h-4 w-4 absolute -top-2 left-3 bg-transparent" />
          تحذير : إلغاء حجز {name} قد يخصم رسوم حسب سياسة الإلغاء. لا يمكن
          التراجع عن هذا الإجراء.
        </DialogDescription>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            الاحتفاظ بالحجز
          </Button>
          <Button
            onClick={handleCancel}
            disabled={isLoading}
            className="bg-destructive/90 hover:bg-destructive duration-300 transition-all"
          >
            {isLoading ? "جاري الإلغاء..." : "تأكيد الإلغاء"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
