import { TasksPrimaryButtons } from "@/components/dashboard-components/tasks-primary-buttons";

const page = async () => {
  return (
    <div className="container w-full h-full py-6 ">
      <div className="mb-2 flex flex-wrap items-center justify-between space-y-2 gap-x-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">حجوزات</h2>
          <p className="text-muted-foreground">
            هنا لديك قائمة جميع الحجوزات الخاصة بك
          </p>
        </div>
        <TasksPrimaryButtons />
      </div>
    </div>
  );
};

export default page;
