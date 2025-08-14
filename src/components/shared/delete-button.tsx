"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "../ui/button";
import { deleteService } from "@/database/actions/service-actions";
import { toast } from "sonner";

const DeleteButton = ({ serviceId }: { serviceId: string }) => {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    const confirmed = confirm("هل أنت متأكد أنك تريد حذف هذه الخدمة؟");
    if (!confirmed) return;

    setIsDeleting(true);

    try {
      const result = await deleteService(serviceId);
      if (result.success) {
        toast.success("تم حذف الخدمة بنجاح!");
        // يمكنك إعادة تحميل البيانات أو التوجيه لصفحة أخرى هنا
        // router.refresh(); أو router.push("/dashboard/services")
      } else {
        toast.error("فشل في حذف الخدمة", {
          description: result.message,
        });
      }
    } catch (error) {
      toast.error("حدث خطأ أثناء حذف الخدمة.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Button
      variant="outline"
      size="sm"
      className="text-red-600 hover:text-red-700 bg-transparent"
      disabled={isDeleting}
      onClick={handleDelete}
    >
      <Trash2 className="h-3 w-3" />
    </Button>
  );
};

export default DeleteButton;
