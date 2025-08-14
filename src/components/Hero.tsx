"use client";

import {
  Wrench,
  Layers,
  Zap,
  Paintbrush,
  ChevronLeft,
  Compass,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";
import { useEffect } from "react";
import { toast } from "sonner";
import { ServiceCard } from "./website/services-component/service-card";
import { ServiceTypeLink } from "./website/services-component/service-type-link";

const serviceTypes = [
  {
    id: 1,
    title: "السباكة",
    icon: <Wrench className="h-6 w-6" />, // أيقونة الأدوات
    link: "/services/plumbing",
  },
  {
    id: 2,
    title: "الكلادينج",
    icon: <Layers className="h-6 w-6" />, // أيقونة الطبقات أو البناء
    link: "/services/cladding",
  },
  {
    id: 3,
    title: "الكهرباء",
    icon: <Zap className="h-6 w-6" />, // أيقونة البرق
    link: "/services/electricity",
  },
  {
    id: 4,
    title: "الدهان",
    icon: <Paintbrush className="h-6 w-6" />, // أيقونة فرشاة الدهان
    link: "/services/painting",
  },
  {
    id: 5,
    title: "الصيانة العامة",
    icon: <Wrench className="h-6 w-6" />, // أيقونة الصيانة
    link: "/services/maintenance",
  },
];

// Define the Offer type if not already imported
type Offer = {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  isPrimary: boolean;
  originalPrice: number;
  discountedPrice: number;
  expirationDate: Date | string;
};

// Define the Service type if not already imported
type Service = {
  id: string;
  category: string;
  // Add other properties as needed for your ServiceCard component
};

export default function Home({
  offers,
  services,
}: {
  offers: Offer[];
  services: Service[];
}) {
  useEffect(() => {
    toast.info("قريباً 👀", {
      description:
        "موقعنا قيد التطوير لتقديم تجربة مميزة. ترقب وصولنا قريبًا بكل جديد ومثير!",
      duration: 8000,
      className: "sm:max-w-md",
    });
  }, []);

  const categorizedOffers = offers;

  return (
    <div className="min-h-screen bg-background">
      <div className="container  px-4 mx-auto py-12 ">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold"> الاكثر طلبا</h2>
          <Link href={"#serviceTypes"}>
            <Button variant="outline" className="gap-1">
              جميع الخدمات
              <ChevronLeft className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        <Carousel className="max-w-full  ">
          <CarouselContent className="flex px-0">
            {services.map((service) => (
              <CarouselItem
                key={service.id}
                className="md:basis-1/2 lg:basis-1/4"
              >
                <ServiceCard
                  service={service}
                  id={service.id}
                  category={service.category}
                />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-0 rounded-l-none h-20" />
          <CarouselNext className="right-0 rounded-r-none h-20" />
        </Carousel>
      </div>

      {/* <div className="container px-4 mx-auto py-12 ">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold"> أفضل العروض</h2>
          <Link href={"/offers"}>
            <Button variant="outline" className="gap-1">
              جميع العروض
              <ChevronLeft className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        <Carousel className="max-w-full  ">
          <CarouselContent className="flex px-0">
            {categorizedOffers.map((offer, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/4">
                <OfferCard key={index} offer={offer} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-0 rounded-l-none h-20" />
          <CarouselNext className="right-0 rounded-r-none h-20" />
        </Carousel>
      </div> */}

      <section
        key="service-types"
        aria-label="تصفح حسب نوع الخدمة"
        className=" container px-4 mx-auto py-12 md:py-16"
      >
        <h2 className="text-3xl font-bold mb-8 flex items-center gap-2">
          تصفح حسب نوع الخدمة
          <Compass className="h-6 w-6 text-primary" />
        </h2>
        <div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4"
          id="serviceTypes"
        >
          {serviceTypes.map((type) => (
            <ServiceTypeLink key={type.id} serviceType={type} />
          ))}
        </div>
      </section>
    </div>
  );
}
