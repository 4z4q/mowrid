import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ListCheck, MessageCircle, Plus } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getAdminBooking } from "@/database/actions/booking-action";
import { formatCurrency } from "@/utils/utils";
import { DialogDemo } from "@/components/dashboard-components/shared/dialog-booking";

interface RecentSalesProps {
  data: DialogDemoProps[];
}

const page = async () => {
  const bookings: DialogDemoProps[] = await getAdminBooking();

  return (
    <div className="w-full py-6 px-4">
      <div className="flex flex-col gap-6 ">
        {/* العنوان وأزرار الإجراءات */}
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

        {/* بطاقات الإحصائيات */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard
            title="إجمالي الحجوزات"
            value="24 حجز"
            change="+5 حجوزات هذا الأسبوع"
            icon={<ListCheck className="h-4 w-4" />}
          />

          <StatCard
            title="تقييمات العملاء"
            value="4.8 / 5"
            change="بناءً على 132 تقييم"
            icon={<MessageCircle className="h-4 w-4" />}
          />

          <StatCard
            title="خدماتك"
            value="3 خدمات"
            change="خدمة جديدة مضافة مؤخرًا"
            icon={<ListCheck className="h-4 w-4" />}
          />
        </div>

        {/* قسم الحجوزات الأخيرة */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ListCheck className="h-5 w-5" />
              <span>اخر الطلبات</span>
            </CardTitle>
            <CardDescription>
              {bookings.length > 0
                ? `لديك ${bookings.length} طلبات جديدة`
                : "لا توجد طلبات جديدة"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <RecentSales data={bookings} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

// مكون مساعد لبطاقات الإحصائيات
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
          {data.map((item, index) => (
            <DialogDemo
              key={index}
              id={item.id}
              name={`${item.firstName} ${item.lastName}`}
              servicePrice={item.totalPrice}
              customerEmail={item.customerEmail}
              serviceName={item.serviceName}
              start_date={item.start_date ?? undefined}
              end_date={item.end_date ?? undefined}
              customerPhone={item.customerPhon}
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
                      {item.customerEmail}
                    </p>
                  </div>
                  <div className="font-medium whitespace-nowrap">
                    {formatCurrency(item.totalPrice!)}
                  </div>
                </div>
              </Card>
            </DialogDemo>
          ))}
        </div>
      )}
    </div>
  );
}
