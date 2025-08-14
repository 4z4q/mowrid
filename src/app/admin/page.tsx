import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ListCheck, Plus } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getServicesCount, getVendorsCount } from "@/database/actions/stats";
import { getPendingVendors } from "@/database/actions/vendor-action";
import { VendorApprovalDialog } from "@/components/admin-components/vendor-dialog";

interface RecentSalesProps {
  data: RegisterVendorInput[];
}

const page = async () => {
  const vendors = await getPendingVendors();
  // console.log(vendors)

  const servicesCount = await getServicesCount();
  const vendorCount = await getVendorsCount();
  return (
    <div className="w-full py-6 px-4">
      <div className="flex flex-col gap-6 ">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">
              مرحبًا بك في لوحة التحكم 👋
            </h1>
            <p className="text-muted-foreground mt-1">
              نظرة عامة على أداء متجرك
            </p>
          </div>
          <Button className="gap-2">
            <Plus size={18} />
            <span>أضافة خدمة</span>
          </Button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard
            title="إجمالي عدد المزودين"
            value={`${vendorCount} مزود`}
            change="+5 مزودين هذا الأسبوع"
            icon={<ListCheck className="h-4 w-4" />}
          />

          <StatCard
            title="الخدمات المتاحة"
            value={`${servicesCount} خدمات`}
            change="خدمة جديدة مضافة مؤخرًا"
            icon={<ListCheck className="h-4 w-4" />}
          />
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ListCheck className="h-5 w-5" />
              <span>اخر الطلبات</span>
            </CardTitle>
            <CardDescription>
              {vendors.length > 0
                ? `لديك ${vendors.length} طلبات جديدة`
                : "لا توجد طلبات جديدة"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <RecentSales data={vendors} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

const StatCard = ({
  title,
  value,
  change,
  icon,
}: {
  title: string;
  value: string;
  change: string;
  icon: React.ReactNode;
}) => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between pb-2">
      <CardTitle className="text-sm font-medium">{title}</CardTitle>
      {icon}
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
      <p className="text-xs text-muted-foreground">{change}</p>
    </CardContent>
  </Card>
);
export default page;

export function RecentSales({ data }: RecentSalesProps) {
  return (
    <div className="space-y-4" dir="rtl">
      {data.length === 0 ? null : (
        <div className="flex flex-col gap-3 ">
          {data.map((item) => (
            <VendorApprovalDialog
              key={item.id}
              id={item.id}
              firstName={item.firstName}
              lastName={item.lastName}
              email={item.email}
              phone={item.phone}
              business_name={item.business_name}
              city={item.city}
              district={item.district}
              street_name={item.street_name}
              description={item.description}
              national_id_image_url={item.national_id_image_url}
              license_document_url={item.license_document_url}
              category_id={item.category_id}
            >
              <Card className="flex flex-row p-3 gap-3 cursor-pointer hover:bg-gray-50 transition-colors">
                <Avatar className="hidden sm:block h-10 w-10">
                  <AvatarImage src="/avatars/01.png" alt="Avatar" />
                  <AvatarFallback className="bg-primary/10">
                    {item.firstName?.[0] ?? ""}
                    {item.lastName?.[0] ?? ""}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-1 items-center justify-between gap-2 overflow-hidden">
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">
                      {item.firstName} {item.lastName}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {item.email}
                    </p>
                  </div>
                  <div className="font-medium whitespace-nowrap text-gray-500 text-sm">
                    {item.business_name}
                  </div>
                </div>
              </Card>
            </VendorApprovalDialog>
          ))}
        </div>
      )}
    </div>
  );
}
