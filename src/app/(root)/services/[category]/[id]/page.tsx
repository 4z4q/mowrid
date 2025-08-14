import { Calendar, MapPin, Star, ArrowLeft, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import ReviewForm from "@/components/review-form";
import Link from "next/link";
import { notFound } from "next/navigation";

import BookingModal from "@/components/website/booking-component/booking-model";
import { CarouselSize } from "@/components/shared/image-carousel";
import { formatCurrency, getCategoryNameInArabic } from "@/utils/utils";
import { auth } from "../../../../../../auth";
import ShareButton from "@/components/shared/share-button";
import { servicesData } from "@/constants/services-data";

// Constants
const STARS = [1, 2, 3, 4, 5];

// Types
interface ServiceDetailsPageProps {
  params: { id: string; category: string };
}

interface SidBarProps {
  price: string;
  ratingAvg?: number;
  reviewCount?: number;
  capacity?: string;
  category: string;
  location: string;
  is_available: boolean;
  isMobile?: boolean;
  serviceName?: string;
  serviceId?: string;
  userInfo?: {
    id: string;
    name: string;
    email: string;
    phone: string;
  };
}

// Helper Components
const RatingDisplay = ({
  rating,
  reviewCount,
  size = "default",
}: {
  rating: number;
  reviewCount?: number;
  size?: "default" | "small";
}) => {
  const starSize = size === "small" ? "h-4 w-4" : "h-5 w-5";

  return (
    <div className="flex items-center">
      <div className="flex">
        {STARS.map((star) => (
          <Star
            key={star}
            className={`${starSize} ${
              star <= Math.round(rating)
                ? "text-yellow-400 fill-yellow-400"
                : "text-gray-300"
            }`}
          />
        ))}
      </div>
      {reviewCount && (
        <span
          className={`mr-1 ${
            size === "small" ? "text-sm" : "text-muted-foreground"
          }`}
        >
          ({reviewCount} تقييم)
        </span>
      )}
    </div>
  );
};

const ServiceHeader = ({
  name,
  address,
  ratingAvg,
  reviewCount,
  capacity,
  category,
}: {
  name: string;
  address: string;
  ratingAvg: number;
  reviewCount: number;
  capacity?: string;
  category: string;
}) => (
  <div className="flex-1">
    <h1 className="text-2xl font-bold tracking-tight md:text-3xl">{name}</h1>
    <div className="flex items-center mt-2 text-muted-foreground">
      <MapPin className="h-4 w-4 ml-1" />
      <span>{address}</span>
    </div>

    {/* {category === "halls" && capacity && (
      <div className="flex flex-wrap items-center gap-4 mt-4">
        <Separator orientation="vertical" className="h-6" />
        <div className="flex items-center">
          <span>حتى {capacity} شخص</span>
          <Users className="h-5 w-5 mr-1 text-muted-foreground" />
        </div>
      </div>
    )} */}
  </div>
);

const ServiceDetailsTab = ({
  description,
  name,
}: {
  description: string;
  name: string;
}) => (
  <div className="space-y-6">
    <div>
      <h2 className="mb-3 text-xl font-semibold">عن {name}</h2>
      <p className="text-muted-foreground">{description}</p>
    </div>

    <div>
      <h2 className="mb-3 text-xl font-semibold">الموقع</h2>
      <div className="overflow-hidden rounded-lg aspect-[16/9] bg-muted">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d8431.3579078516!2d44.16660488292191!3d13.977003156278963!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2s!4v1741387238964!5m2!1sen!2s"
          width="100%"
          height="100%"
          className="border-0"
          loading="lazy"
          allowFullScreen
        />
      </div>
    </div>
  </div>
);

const AmenitiesTab = ({ amenities }: { amenities: string[] }) => (
  <>
    <h2 className="mb-4 text-xl font-semibold">المرافق والخدمات</h2>
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {amenities?.map((amenity) => (
        <div key={amenity} className="flex items-center">
          <div className="flex items-center justify-center w-8 h-8 ml-3 rounded-full bg-primary/10">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-primary"
            >
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
              <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
          </div>
          <span>{amenity}</span>
        </div>
      ))}
    </div>
  </>
);

const ReviewsTab = ({
  ratingAvg,
  reviewCount,
}: {
  ratingAvg: number;
  reviewCount: number;
}) => (
  <div className="space-y-6">
    <h2 className="text-xl font-semibold">تقييمات الزوار</h2>

    <ReviewForm />
    <Separator />
    {/* <ReviewList reviews={reviewCount} /> */}
  </div>
);

const SidBar = ({
  price,
  ratingAvg,
  reviewCount,
  capacity,
  category,
  location,
  is_available,
  isMobile,
  serviceName = "",
  serviceId = "",
  userInfo,
}: SidBarProps) => {
  return (
    <div className={`${isMobile ? "block md:hidden mb-6" : "hidden md:block"}`}>
      <div className="sticky top-24 p-6 border rounded-xl bg-card">
        <div className="flex items-center justify-between mb-4">
          <span className=" font-medium">اليوم</span>
          <span className="text-xl font-bold">
            {formatCurrency(Number(price))}
          </span>
        </div>

        <div className="mb-6 space-y-3">
          {category === "halls" && capacity && (
            <div className="flex justify-between items-center py-2 border-b">
              <span className="font-medium">السعة</span>
              <span>{capacity} شخص</span>
            </div>
          )}
          <div className="flex justify-between items-center py-2 border-b">
            <span className="font-medium">الموقع</span>
            <span>{location}</span>
          </div>

          {/* <div className="py-2 border-b ">
            <RatingDisplay
              rating={ratingAvg}
              reviewCount={reviewCount}
              size="small"
            />
          </div> */}

          <div className="flex justify-between items-center py-2">
            <span className="font-medium">التوفر</span>
            <Badge
              variant="outline"
              className={
                is_available
                  ? "bg-green-50 text-green-700"
                  : "bg-red-50 text-red-700"
              }
            >
              {is_available ? "متوفرة" : "غير متوفرة"}
            </Badge>
          </div>
        </div>

        <div className="flex gap-2 flex-row-reverse justify-start">
          <ShareButton />
          <Button variant="outline" size="icon" className="rounded-full">
            <Bookmark className="h-4 w-4" />
            <span className="sr-only">حفظ</span>
          </Button>

          <BookingModal
            serviceName={serviceName}
            servicePrice={price}
            serviceType={category}
            serviceId={serviceId}
            userInfo={userInfo}
            defaultValues={{
              date: { from: new Date(), to: undefined },
              serviceId,
              timeSlot: "",
              customerName: userInfo?.name || "",
              customerPhone: userInfo?.phone || "",
              customerEmail: userInfo?.email || "",
              paymentMethod: "card",
              specialRequests: "",
            }}
          >
            <Button
              className="bg-primary hover:bg-primary/90 flex-1"
              disabled={!is_available}
            >
              {is_available ? "احجز الآن" : "غير متوفر"}
              <Calendar className="mr-2 h-4 w-4" />
            </Button>
          </BookingModal>
        </div>
      </div>
    </div>
  );
};

export default async function ServiceDetailsPage({
  params,
}: ServiceDetailsPageProps) {
  const { category, id } = await params;
  const session = await auth();
  console.log("category:", category, id);
  // const service = await getServiceByIdWithGallery(id);
  const service = servicesData.find(
    (s) => s.type.toString() === category && Number(s.id) === Number(id)
  );

  console.log("Service Details:", service);

  if (!service) {
    notFound();
  }

  const arabicCategoryName = getCategoryNameInArabic(category);
  const userInfo = session?.user
    ? {
        id: session.user.id || "",
        name: session.user.name || "",
        email: session.user.email || "",
        phone: session.user.phone || "", // Ensure phone is always a string
      }
    : undefined;

  return (
    <div className="min-h-screen" dir="rtl">
      <div className="container py-6 md:py-8">
        <Link
          href={`/services/${category}`}
          className="inline-flex items-center mb-6 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          العودة إلى {arabicCategoryName}
          <ArrowLeft className="mr-2 h-4 w-4" />
        </Link>

        <div className="flex flex-col justify-between gap-6 mb-6 md:flex-row md:items-start">
          <ServiceHeader
            name={service.name}
            address={service.address}
            ratingAvg={service.ratingAvg}
            reviewCount={service.reviewCount}
            capacity={service.capacity}
            category={service.category}
          />
        </div>

        <CarouselSize
          gallery={service.gallery || ["https://placehold.co/300x300/png"]}
        />

        <SidBar
          price={service.price}
          ratingAvg={service.ratingAvg}
          reviewCount={service.reviewCount}
          capacity={service.capacity}
          category={service.category}
          location={service.location}
          is_available={service.status === "approved"}
          isMobile={true}
          serviceName={service.name}
          serviceId={service.id}
          userInfo={userInfo}
        />

        <div className="grid gap-8 md:grid-cols-[1fr_300px]">
          <div>
            <Tabs defaultValue="details" dir="rtl">
              <TabsList className="mb-6">
                <TabsTrigger value="details">تفاصيل</TabsTrigger>
                <TabsTrigger value="amenities">المرافق</TabsTrigger>
                <TabsTrigger value="reviews">التقييمات</TabsTrigger>
              </TabsList>

              <TabsContent value="details">
                <ServiceDetailsTab
                  description={service.description}
                  name={service.name}
                />
              </TabsContent>

              <TabsContent value="amenities">
                {service.amenities ? (
                  <AmenitiesTab amenities={service.amenities} />
                ) : (
                  <p>لا توجد مرافق متاحة</p>
                )}
              </TabsContent>

              <TabsContent value="reviews">
                <ReviewsTab
                  ratingAvg={service.ratingAvg}
                  reviewCount={service.reviewCount}
                />
              </TabsContent>
            </Tabs>
          </div>

          <SidBar
            price={service.price}
            ratingAvg={service.ratingAvg}
            reviewCount={service.reviewCount}
            capacity={service.capacity}
            category={service.category}
            location={service.location}
            is_available={service.status === "approved"}
            serviceName={service.name}
            serviceId={service.id}
            userInfo={userInfo}
          />
        </div>
      </div>
    </div>
  );
}
