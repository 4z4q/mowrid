"use client";
import Image from "next/image";
import Link from "next/link";
import { parseAsInteger, useQueryState } from "nuqs";
import { MapPin, Users, Star, Search, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SelectFilter } from "@/components/website/services-component/filters/SelectFilter";
import { CheckboxFilter } from "@/components/website/services-component/filters/CheckboxFilter";
import { PriceRangeFilter } from "@/components/website/services-component/filters/PriceRangeFilter";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { CAPACITIES, LOCATIONS } from "@/constants";
import { formatCurrency } from "@/utils/utils";
import { cn } from "@/lib/utils";
import { useEffect } from "react";
import { useSearchParams } from "next/navigation";

interface FilterServices {
  id: number;
  name: string;
  location: string;
  price: number;
  category: string;
  primaryImage: string;
  description: string;
  capacity?: number;
  ratingAvg?: number;
  hasBooked?: boolean; // Assuming this is used to check if the service is already booked
}

interface Props {
  filteredServices: FilterServices[];
  category?: string;
  arabicCategoryName?: string;
}

function filterServices(
  services: FilterServices[],
  searchValue: string,
  location: string,
  price: number,
  capacity: string
): FilterServices[] {
  return services.filter((item) => {
    const matchName = searchValue
      ? item.name.toLowerCase().includes(searchValue.toLowerCase())
      : true;

    const matchLocation = location
      ? item.location.toLowerCase().includes(location.toLowerCase())
      : true;

    const matchPrice = price ? item.price <= price : true;

    const matchesCapacity = capacity
      ? (item.capacity ?? 0) <= parseInt(capacity)
      : true;

    return matchName && matchLocation && matchPrice && matchesCapacity;
  });
}

export const ProductsAndFilter = ({
  filteredServices,
  category,
  arabicCategoryName,
}: Props) => {
  const params = useSearchParams();

  const searchValue = params.get("name") || "";

  const [value, setSearchValue] = useQueryState("name", {
    defaultValue: "",
  });

  const [location, setLocation] = useQueryState("location", {
    defaultValue: "",
  });

  const [price, setPrice] = useQueryState(
    "price",
    parseAsInteger.withDefault(0)
  );

  const [capacity, setCapacity] = useQueryState("capacity", {
    defaultValue: "",
  });

  const [sortBy, setSortBy] = useQueryState("sortBy", {
    defaultValue: "recommended",
  });

  const handleResetFilters = () => {
    setLocation("");
    setPrice(0);
    setCapacity("");
    setSortBy("recommended");
    setSearchValue("");
  };

  const filtered = filterServices(
    filteredServices,
    searchValue,
    location,
    price,
    capacity
  );

  function sortServices(
    services: FilterServices[],
    sortBy: string
  ): FilterServices[] {
    const sorted = [...services]; // ما نعدل الأصل مباشرة
    switch (sortBy) {
      case "price-low":
        return sorted.sort((a, b) => a.price - b.price);
      case "price-high":
        return sorted.sort((a, b) => b.price - a.price);
      case "capacity":
        return sorted.sort((a, b) => (b.capacity ?? 0) - (a.capacity ?? 0));
      case "rating":
        return sorted.sort((a, b) => (b.ratingAvg ?? 0) - (a.ratingAvg ?? 0));
      default:
        return sorted;
    }
  }

  const results = sortServices(filtered, sortBy);
  // console.log(results)
  // console.log(results.length)

  return (
    <div className="mb-8 grid gap-6 md:grid-cols-[280px_1fr]">
      {/* Mobile Filters */}
      <div className="md:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" className="w-full">
              <SlidersHorizontal className="mr-2 h-4 w-4" />
              تصفية البحث
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="max-h-screen overflow-y-auto">
            <SheetHeader className="mt-4 pb-0">
              <SheetTitle>تصفية {arabicCategoryName}</SheetTitle>
              <SheetDescription>
                قم بتحديد خيارات البحث للعثور على الخيار المثالي.
              </SheetDescription>
            </SheetHeader>
            <div className="mt-6 px-4">
              {/* Checkbox Filter */}
              <CheckboxFilter
                title="الموقع"
                options={LOCATIONS}
                prefix="mobile-location"
                onChange={setLocation}
                value={location}
              />
              {/* Price Filter */}
              <PriceRangeFilter price={price} setPrice={setPrice} />

              {/* Select Size Filter */}

              {category === "halls" && (
                <SelectFilter
                  title="سعة القاعة"
                  options={CAPACITIES}
                  setCapacity={setCapacity}
                />
              )}
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop Filters */}
      <div className="hidden space-y-6 md:block">
        <CheckboxFilter
          title="الموقع"
          options={LOCATIONS}
          prefix="desktop-location"
          value={location}
          onChange={setLocation}
        />

        <PriceRangeFilter price={price} setPrice={setPrice} />

        {category === "halls" && (
          <SelectFilter
            title="سعة القاعة"
            options={CAPACITIES}
            setCapacity={setCapacity}
          />
        )}

        <Button
          className="rounded-lg border p-4 w-full"
          onClick={handleResetFilters}
        >
          إعادة تعيين الفلاتر
        </Button>
      </div>

      {/* Results */}
      {results.length === 0 ? (
        <div className="text-center text-muted-foreground py-10 space-y-4">
          <p className="text-lg font-medium">😕 لم يتم العثور على نتائج</p>
          <p className="text-sm">
            جرب تعديل خيارات البحث أو إعادة تعيين الفلاتر
          </p>
          <Button variant="outline" onClick={handleResetFilters}>
            إعادة تعيين الفلاتر
          </Button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-semibold">
                {arabicCategoryName} المتوفر
              </h2>
              <p className="text-sm text-muted-foreground">
                عرض {results.length} خدمة
              </p>
            </div>
            <Select
              defaultValue="recommended"
              dir="rtl"
              onValueChange={setSortBy}
              value={sortBy}
            >
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="ترتيب حسب" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recommended">الموصى بها</SelectItem>
                <SelectItem value="price-low">
                  السعر: من الأقل إلى الأعلى
                </SelectItem>
                <SelectItem value="price-high">
                  السعر: من الأعلى إلى الأقل
                </SelectItem>
                {/* Remove capacity filter for all other categories */}
                {category === "halls" && (
                  <SelectItem value="capacity">السعة</SelectItem>
                )}
                <SelectItem value="rating">التقييم</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div
            className={cn(
              "grid gap-6",
              results.length > 2
                ? "lg:grid-cols-3 xl:grid-cols-4"
                : "lg:grid-cols-2"
            )}
          >
            {results.map((hall) => (
              <Card
                key={hall.id}
                className="overflow-hidden transition-all hover:shadow-lg pt-0"
              >
                <div className="aspect-video w-full overflow-hidden">
                  <Image
                    src={
                      hall?.primaryImage || "https://placehold.co/300x300/png"
                    }
                    alt={hall.name}
                    width={500}
                    height={300}
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                    placeholder="blur"
                    blurDataURL="https://placehold.co/300x300/png"
                    loading="lazy"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle>{hall.name}</CardTitle>
                      <CardDescription className="mt-1 flex items-center">
                        {category === "halls" && (
                          <>
                            <MapPin className="ml-1 h-3 w-3" /> {hall.location}
                          </>
                        )}
                      </CardDescription>
                    </div>
                    <div className="flex items-center rounded-md bg-primary/10 px-2 py-1">
                      <Star className="mr-1 h-3 w-3 fill-primary text-primary" />
                      <span className="text-xs font-medium">
                        {hall.ratingAvg}
                      </span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="mb-4 text-sm text-muted-foreground line-clamp-1">
                    {hall.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 justify-between w-full">
                      {category === "halls" && (
                        <div className="flex items-center">
                          <Users className="h-4 w-4 text-muted-foreground" />
                          <span className="mr-1 text-sm">{hall.capacity}</span>
                        </div>
                      )}

                      <div className="flex items-center">
                        <span className="font-semibold">
                          {formatCurrency(Number(hall.price))}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Link
                    href={`/services/${hall.category}/${hall.id}`}
                    className="w-full"
                    key={hall.id}
                  >
                    <Button variant="outline" className="w-full">
                      رؤية باقي التفاصيل
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
