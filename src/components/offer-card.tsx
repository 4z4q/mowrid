import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { formatDistance } from "date-fns";
import { ar } from "date-fns/locale";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { toast } from "sonner";
import { offerSelectType } from "@/database/schema/offers/offers";
import { getDiscountPercentage } from "@/utils/utils";

interface OfferCardProps {
  offer: offerSelectType;
}

export function OfferCard({ offer }: OfferCardProps) {
  const {
    id,
    title,
    description,
    originalPrice,
    discountedPrice,
    image,
    expirationDate,
    category,
    featured,
    code,
  } = offer;

  const expirationDate2 = new Date(expirationDate);
  const today = new Date();
  const isExpiringSoon =
    expirationDate2.getTime() - today.getTime() < 7 * 24 * 60 * 60 * 1000; // 7 days

  const timeLeft = formatDistance(expirationDate2, today, {
    addSuffix: false,
    locale: ar,
  });

  return (
    <Card className="overflow-hidden transition-all hover:shadow-lg duration-300 pt-0">
      {/* صورة العرض والعنوان داخل الغلاف */}
      <div className="relative">
        <Image
          src={image}
          alt={title}
          width={500}
          height={300}
          className="h-48 w-full object-cover"
        />

        {featured && (
          <Badge className="absolute right-2 top-2 bg-yellow-500 hover:bg-yellow-600">
            عرض مميز
          </Badge>
        )}

        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
          <h3 className="text-lg font-bold text-white">{title}</h3>
        </div>
      </div>

      {/* محتوى البطاقة */}
      <CardContent className="p-4 flex flex-col gap-3">
        {/* الوصف */}
        <p className="line-clamp-1 text-sm text-muted-foreground">
          {description}
        </p>

        {/* السعر والخصم */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground line-through">
              {originalPrice} ريال
            </span>
            <span className="text-lg font-bold text-primary">
              {discountedPrice} ريال
            </span>
          </div>
          <Badge className="text-sm" variant="secondary">
            خصم{" "}
            {getDiscountPercentage(
              Number(originalPrice),
              Number(discountedPrice)
            )}
            %
          </Badge>
        </div>

        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <span>ينتهي في: {timeLeft}</span>
        </div>
      </CardContent>

      {/* الأزرار */}
      <CardFooter className="border-t bg-muted/50 p-4">
        <div className="flex w-full gap-2">
          <Button asChild className="flex-1">
            <Link href={`/offers/${id}`}>باقي التفاصيل</Link>
          </Button>
          {/* <Button variant="outline" className="flex-1">
            <ShoppingCart className="mr-2 h-4 w-4" />
            حجز العرض
          </Button> */}
        </div>
      </CardFooter>
    </Card>
  );
}
