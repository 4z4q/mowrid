import { TasksPrimaryButtons } from "@/components/dashboard-components/tasks-primary-buttons";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Edit, Eye } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getServiceByVendor } from "@/database/actions/service-actions";
import { auth } from "../../../../auth";
import DeleteButton from "@/components/shared/delete-button";

const ServicesPage = async () => {
  const vendor = await auth();

  if (!vendor) return null;

  const services = (await getServiceByVendor(vendor?.user?.id || "")) || [];
  // console.log("services", services.length);

  return (
    <div className="container w-full h-full py-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-y-4 gap-x-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">خدماتي</h2>
          <p className="text-muted-foreground">
            أدر جميع خدماتك وتتبع حالتها بسهولة.
          </p>
        </div>
        <TasksPrimaryButtons />
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services?.length > 0 ? (
          services.map((service) => (
            <Card
              key={service.id}
              className="overflow-hidden pt-0 transition-shadow hover:shadow-lg"
            >
              <div className="relative">
                <Image
                  src={
                    service.primaryImage || "https://placehold.co/1200x600/png"
                  }
                  alt={service.name}
                  width={300}
                  height={200}
                  className="h-48 w-full object-cover"
                />
                {/* <div className="absolute top-3 right-3">
                {StatusBadge(service.status)}
              </div> */}
              </div>

              <CardContent className="pt-0">
                <div className="space-y-3">
                  <h3 className="font-semibold text-lg text-primary line-clamp-1">
                    {service.name}
                  </h3>
                  {/* <div className="flex items-center justify-between">
                  <span className="text-sm ">
                    السعر لليوم الواحد
                  </span>
                  <span className="font-semibold text-lg text-blue-600">
                    {service.price} ريال
                  </span>
                </div> */}

                  <p className="text-sm text-muted-foreground line-clamp-1">
                    {service.description}
                  </p>

                  <div className="flex gap-2 pt-2">
                    <Link
                      href={`/services/${service.category}/${service.id}`}
                      className="flex-1 bg-transparent"
                    >
                      <Button variant="outline" className="w-full" size="sm">
                        <Eye className="ml-1 h-3 w-3" />
                        عرض
                      </Button>
                    </Link>

                    <Link
                      href={`/dashboard/services/edit/${service.id}`}
                      className="flex-1 bg-transparent"
                    >
                      <Button variant="outline" className="w-full" size="sm">
                        <Edit className="ml-1 h-3 w-3" />
                        تعديل
                      </Button>
                    </Link>
                    <DeleteButton serviceId={service.id} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <p className="">ليس لديك اي بيانات </p>
        )}
      </div>
    </div>
  );
};

export default ServicesPage;

// شارة الحالة (Status Badge)
const StatusBadge = ({ status }: { status: string }) => {
  const statusStyles = {
    published: "bg-green-100 text-green-800 border-green-200",
    pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
    blocked: "bg-red-100 text-red-800 border-red-200",
  };
  const statusText = {
    published: "منشور",
    pending: "قيد المراجعة",
    blocked: "محظور",
  };
  return (
    <Badge
      variant="outline"
      className={`font-medium px-2 py-1 text-xs ${
        statusStyles[status as keyof typeof statusStyles]
      }`}
    >
      {statusText[status as keyof typeof statusText] || "غير معروف"}
    </Badge>
  );
};
