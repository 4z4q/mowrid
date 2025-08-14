"use client";

import { useMemo, useRef, useState } from "react";
import { SearchFilter } from "../../../components/website/services-component/filters/search-filter";
import { ServiceCard } from "../../../components/website/services-component/service-card";
import { ServiceTypeLink } from "../../../components/website/services-component/service-type-link";
import {
  Compass,
  Building,
  Music,
  Camera,
  Utensils,
  Palette,
  Car,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

// const packages = [
//   {
//     id: 1,
//     title: "باقة الرفاهية",
//     description: "خدمات شاملة مميزة لتجربة لا تُنسى في مناسبتك",
//     price: "5,000 دولار",
//     features: [
//       "قاعة فاخرة",
//       "خدمات طعام ممتازة",
//       "تصوير احترافي",
//       "فرقة موسيقية حية",
//       "مواصلات فاخرة",
//     ],
//     popular: true,
//     image: "/image/pexels-mahmoud-sobhy-2151362009-31635051.jpg",
//   },
//   {
//     id: 2,
//     title: "الباقة العادية",
//     description: "خدمات عالية الجودة بأسعار معقولة لمناسبتك الخاصة",
//     price: "2,500 دولار",
//     features: [
//       "قاعة جميلة",
//       "خدمات طعام جيدة",
//       "خدمات التصوير",
//       "خدمات دي جي",
//       "مواصلات",
//     ],
//     popular: false,
//     image: "/image/pexels-mahmoud-sobhy-2151362009-31635051.jpg",
//   },
//   {
//     id: 3,
//     title: "الباقة الاقتصادية",
//     description: "خدمات أساسية تجعل مناسبتك مميزة دون تكاليف باهظة",
//     price: "1,200 دولار",
//     features: [
//       "تأجير قاعة",
//       "خدمات طعام أساسية",
//       "تصوير (4 ساعات)",
//       "تأجير نظام صوتي",
//       "تركيب ديكور",
//     ],
//     popular: false,
//     image: "/image/pexels-mahmoud-sobhy-2151362009-31635051.jpg",
//   },
// ];

const serviceTypes = [
  {
    id: 1,
    title: "القاعات",
    icon: <Building className="h-6 w-6" />,
    link: "/services/halls",
  },
  {
    id: 2,
    title: "الفنانين والفرق",
    icon: <Music className="h-6 w-6" />,
    link: "/services/artists",
  },
  {
    id: 3,
    title: "المصورين",
    icon: <Camera className="h-6 w-6" />,
    link: "/services/photography",
  },
  {
    id: 4,
    title: "الملابس",
    icon: <Utensils className="h-6 w-6" />,
    link: "/services/clothing",
  },
  {
    id: 5,
    title: "المواصلات",
    icon: <Car className="h-6 w-6" />,
    link: "/services/transportation",
  },
  {
    id: 6,
    title: "الديكور",
    icon: <Palette className="h-6 w-6" />,
    link: "/services/decor",
  },
];

interface Service {
  id: number;
  name: string;
  description: string;
  ratingAvg?: number;
  category?: string;
}

export default function ServicesClientPage({
  services,
}: {
  services: Service[];
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");

  const filteredServices = useMemo(() => {
    return services?.filter((service) => {
      const matchesSearch =
        service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter =
        selectedFilter === "all" || service.category === selectedFilter;
      return matchesSearch && matchesFilter;
    });
  }, [services, searchQuery, selectedFilter]);

  const carouselPlugin = useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true, stopOnMouseEnter: false })
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      {/* <header className="bg-muted w-full">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
              ابحث عن الخدمات المثالية
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              اكتشف واحجز أفضل الخدمات المصنفة لمناسبتك الخاصة
            </p>
            <SearchFilter
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedFilter={selectedFilter}
              setSelectedFilter={setSelectedFilter}
            />
          </div>
        </div>
      </header> */}

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <AnimatePresence>
          {/* Featured Packages Section */}

          {/* All Services Section */}
          <motion.section
            key="services"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            aria-label="جميع الخدمات"
          >
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-2">
              جميع الخدمات
              <span className="text-muted-foreground text-lg">
                ({filteredServices.length})
              </span>
            </h2>
            {filteredServices.length > 0 ? (
              <Carousel plugins={[carouselPlugin.current]} className="w-full">
                <CarouselContent className="flex px-0">
                  {filteredServices.map((service) => (
                    <CarouselItem
                      key={service.id}
                      className={
                        filteredServices.length === 1
                          ? "md:basis-full"
                          : filteredServices.length === 2
                          ? "md:basis-1/2"
                          : "md:basis-1/4"
                      }
                    >
                      <ServiceCard
                        service={service}
                        id={service.id}
                        category={service.category}
                      />
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </Carousel>
            ) : (
              <div className="my-12 text-center" aria-live="polite">
                <h3 className="mb-2 text-xl font-semibold">
                  لا توجد خدمات متاحة
                </h3>
                <p className="text-muted-foreground">
                  لا توجد خدمات تطابق معايير البحث الحالية. يرجى تعديل الفلاتر
                  وإعادة المحاولة.
                </p>
              </div>
            )}
          </motion.section>

          {/* Service Types Section */}
          <motion.section
            key="service-types"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            aria-label="تصفح حسب نوع الخدمة"
            className=" py-12 md:py-16"
          >
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-2">
              تصفح حسب نوع الخدمة
              <Compass className="h-6 w-6 text-primary" />
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
              {serviceTypes.map((type) => (
                <ServiceTypeLink key={type.id} serviceType={type} />
              ))}
            </div>
          </motion.section>
        </AnimatePresence>
      </main>
    </div>
  );
}

//  {!searchQuery && selectedFilter === "all" && (
//       <motion.section
//         key="packages"
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         exit={{ opacity: 0, y: -20 }}
//         transition={{ duration: 0.4 }}
//         aria-label="الباقات المميزة"
//         className="mb-16"
//       >
//         <h2 className="text-3xl font-bold mb-8 flex items-center gap-2">
//           الباقات المميزة
//           <Diamond className="h-6 w-6 text-primary" />
//         </h2>

//         {/* Desktop Grid (hidden on small screens) */}
//         {/* <div className="hidden md:grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
//           {packages.map((pkg) => (
//             <PackageCard key={pkg.id} package={pkg} />
//           ))}
//         </div> */}

//         {/* Mobile Carousel (hidden on medium screens and up) */}
//         {/* <div className="md:hidden">
//           <Carousel>
//             <CarouselContent>
//               {packages.map((pkg) => (
//                 <CarouselItem key={pkg.id}>
//                   <PackageCard package={pkg} />
//                 </CarouselItem>
//               ))}
//             </CarouselContent>
//           </Carousel>
//         </div> */}
//       </motion.section>
//     )}
