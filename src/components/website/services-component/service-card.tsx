import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  formatCurrency,
  getCategoryColor,
  getShortCategoryName,
} from "@/utils/utils";
import { float } from "drizzle-orm/mysql-core";

export function ServiceCard({ service, id }: any) {
  return (
    <Card
      className="h-full flex flex-col hover:shadow-md transition-shadow duration-200 overflow-hidden pt-0"
      dir="rtl"
    >
      <div className="relative h-48 w-full">
        <Image
          src={service.primaryImage || "https://placehold.co/300x300/png"}
          alt={service.name}
          fill
          className="object-cover rounded-t-lg"
          placeholder="blur"
          blurDataURL="https://placehold.co/300x300/png"
        />
        <div className="absolute top-3 left-3">
          <Badge
            className={`${getCategoryColor(
              service.category || "default"
            )} text-white border-none`}
          >
            {getShortCategoryName(service.category)}
          </Badge>
        </div>
      </div>
      <CardHeader className="pb-2">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-lg">{service.name}</h3>
          <div className="flex items-center">
            <span className="text-sm font-medium">
              {service.ratingAvg || Number(0).toFixed(1)}
            </span>
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-grow pb-2">
        <p className="text-muted-foreground text-sm line-clamp-1">
          {service.description}
        </p>
        <p className="font-bold text-lg mt-2">
          {formatCurrency(service.price)}
        </p>
      </CardContent>
      <CardFooter>
        <Link href={`/services/${service.category}/${id}`} className="w-full ">
          <Button variant="outline" className="w-full">
            باقي التفاصيل
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
