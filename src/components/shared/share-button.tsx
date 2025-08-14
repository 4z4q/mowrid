"use client";
import { toast } from "sonner";
import { Button } from "../ui/button";
import { Share2 } from "lucide-react";

const ShareButton = () => {
  const handleShared = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Share this page",
          url: window.location.href,
        });
      } catch (error) {
        console.error("Error sharing:", error);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success("تم نسخ الرابط بنجاح");
    }
  };

  return (
    <Button
      variant="outline"
      size="icon"
      className="rounded-full"
      onClick={handleShared}
    >
      <Share2 className="h-4 w-4" />
      <span className="sr-only">مشاركة</span>
    </Button>
  );
};

export default ShareButton;
