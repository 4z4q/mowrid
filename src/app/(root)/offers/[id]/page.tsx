import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  Clock,
  ShoppingCart,
  Tag,
  Ticket,
} from "lucide-react";
import { formatDistance } from "date-fns";
import { ar } from "date-fns/locale";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import CopyButton from "@/components/shared/copy-button";
import ShareButton from "@/components/shared/share-button";
import { getDiscountPercentage } from "@/utils/utils";
import { offers } from "@/utils/offers-data";
import { services } from "@/constants/services-data";

export default async function OfferDetailsPage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = await params;
  // const offer = await getOffersById(id);
  const offer = offers.find((offer) => offer.id === Number(id));

  if (!offer) {
    notFound();
  }

  const service = services.find((service) => service.id === offer.serviceId);

  const expirationDate = new Date(offer.expirationDate);
  const today = new Date();
  const isExpiringSoon =
    expirationDate.getTime() - today.getTime() < 7 * 24 * 60 * 60 * 1000; // 7 days

  const timeLeft = formatDistance(expirationDate, today, {
    addSuffix: false,
    locale: ar,
  });

  return (
    <main className="container py-8">
      <Button variant="ghost" size="sm" asChild className="mb-4">
        <Link href="/offers">
          العودة للعروض
          <ArrowLeft className="ml-2 h-4 w-4" />
        </Link>
      </Button>
      <div className="grid gap-8 md:grid-cols-3">
        {/* Main Content */}
        <div className="md:col-span-2">
          <div className="relative mb-6 overflow-hidden rounded-lg">
            <Image
              src={offer.image}
              alt={offer.title}
              width={800}
              height={400}
              className="h-[400px] w-full object-cover"
            />
            {offer.featured && (
              <Badge className="absolute right-4 top-4 bg-yellow-500 hover:bg-yellow-600">
                عرض مميز
              </Badge>
            )}
            {isExpiringSoon && (
              <Badge variant="destructive" className="absolute left-4 top-4">
                ينتهي قريباً
              </Badge>
            )}
          </div>

          <h1 className="mb-4 text-3xl font-bold">{offer.title}</h1>

          <div className="mb-6 flex flex-wrap items-center gap-4">
            <Badge variant="outline" className="flex items-center gap-1">
              <Tag className="h-4 w-4" />
              {getCategoryName(offer.category)}
            </Badge>
            <Badge variant="outline" className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              ينتهي في
              {new Date(offer.expirationDate).toLocaleDateString("ar-SA")}
            </Badge>
            <Badge variant="secondary">
              خصم{" "}
              {getDiscountPercentage(
                offer.originalPrice,
                offer.discountedPrice
              )}
              %
            </Badge>
          </div>

          <div className="mb-8 space-y-4">
            <h2 className="text-xl font-semibold">تفاصيل العرض</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              {offer.description}
            </p>

            {service && (
              <div className="mt-6 rounded-lg border p-4">
                <h3 className="mb-2 text-lg font-medium">معلومات عن الخدمة</h3>
                <p className="mb-4 text-muted-foreground">
                  {service.description}
                </p>
                {service.amenities ? (
                  <div className="flex flex-wrap gap-2">
                    {service.amenities?.map((amenity, index) => (
                      <Badge key={index} variant="secondary">
                        {amenity}
                      </Badge>
                    ))}
                  </div>
                ) : null}
                <div className="mt-4">
                  <Button asChild variant="outline">
                    <Link href={`/services/${service.category}/${service.id}`}>
                      عرض تفاصيل الخدمة
                    </Link>
                  </Button>
                </div>
              </div>
            )}

            <div className="mt-6">
              <h3 className="mb-2 text-lg font-medium">شروط وأحكام العرض</h3>
              <ul className="list-inside list-disc space-y-2 text-muted-foreground">
                <li>
                  العرض ساري حتى تاريخ{" "}
                  {new Date(offer.expirationDate).toLocaleDateString("ar-SA")}
                </li>
                <li>يجب استخدام كود الخصم عند الحجز</li>
                <li>العرض غير قابل للتحويل أو الاسترداد</li>
                <li>لا يمكن الجمع بين هذا العرض وأي عروض أخرى</li>
                <li>الأسعار قابلة للتغيير دون إشعار مسبق</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="md:col-span-1">
          <div className="sticky top-24 rounded-lg border bg-card p-6 shadow-sm">
            <div className="mb-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  السعر الأصلي
                </span>
                <span className="text-lg line-through">
                  {offer.originalPrice} ريال
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">السعر بعد الخصم</span>
                <span className="text-2xl font-bold text-primary">
                  {offer.discountedPrice} ريال
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  قيمة التوفير
                </span>
                <span className="font-medium text-green-600">
                  {(offer.originalPrice - offer.discountedPrice).toFixed(2)}
                  ريال
                </span>
              </div>
            </div>

            <Separator className="my-4" />

            <div className="mb-6">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>ينتهي العرض خلال: {timeLeft}</span>
                </div>

                <ShareButton />
              </div>
              {/* Import Copy Button */}
              {offer.code && <CopyButton code={offer.code} />}
            </div>

            <div className="space-y-3">
              <Button className="w-full gap-2">
                <ShoppingCart className="h-4 w-4" />
                حجز العرض الآن
              </Button>
              <Button variant="outline" className="w-full gap-2">
                <Ticket className="h-4 w-4" />
                استخدام كود الخصم
              </Button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function getCategoryName(category: string): string {
  const categories: Record<string, string> = {
    halls: "قاعات",
    decor: "ديكور",
    artists: "فنانين",
    clothing: "أزياء",
    photography: "تصوير",
    package: "باقة متكاملة",
  };

  return categories[category] || category;
}
