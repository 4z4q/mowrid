import { columns } from "@/components/dashboard-components/booking-component/columns";
import { DashDialogs } from "@/components/dashboard-components/booking-component/dash-dialogs";
import { DataTable } from "@/components/dashboard-components/shared/data-table";
import { TasksPrimaryButtons } from "@/components/dashboard-components/tasks-primary-buttons";
import { getAdminBooking } from "@/database/actions/booking-action";
import { Payment } from "@/lib/validation";

async function getData(): Promise<Payment[]> {
  // Fetch data from your API here.
  return [
    {
      id: "BKG-005",
      customer: "عبدالله محمد",
      service: "قاعة الورود",

      eventDate: new Date(),
      status: "confirmed",
      paymentMethod: "تحويل بنكي",
      amount: 600,
      email: "skodr@gmail.com",
    },
    {
      id: "BKG-006",
      customer: "نورة سعيد",
      service: "تصميم ديكور الزفاف",

      eventDate: new Date(),
      status: "pending",
      paymentMethod: "دفع إلكتروني",
      amount: 450,
      email: "skodr@gmail.com",
    },

    {
      id: "BKG-010",
      customer: "جميلة خالد",
      service: "قاعة السعادة",

      eventDate: new Date(),
      status: "confirmed",
      paymentMethod: "بطاقة ائتمان",
      amount: 700,
      email: "skodr@gmail.com",
    },
  ];
}
const page = async () => {
  const data = await getAdminBooking();
  return (
    <>
      <div className="mb-2 flex flex-wrap items-center justify-between space-y-2 gap-x-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">حجوزات</h2>
          <p className="text-muted-foreground">
            هنا لديك قائمة جميع الحجوزات الخاصة بك
          </p>
        </div>
        <TasksPrimaryButtons />
      </div>
      <div className="">
        <DataTable data={data} columns={columns} placeholder="email" />
      </div>
      <DashDialogs />
    </>
  );
};

export default page;
