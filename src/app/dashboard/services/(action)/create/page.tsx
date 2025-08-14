import ServiceForm from "@/components/dashboard-components/services-component/form";
import { emptyService } from "@/constants/defaultValues";

const CreatePage = async () => {
  return (
    <div className=" container w-full h-full py-6">
      <ServiceForm
        type="CREATE"
        defaultValues={emptyService}
        // onSubmit={async (data) => {
        //   try {
        //     await createToService(data);
        //     return { success: true };
        //   } catch (error: any) {
        //     return {
        //       success: false,
        //       error: error?.message || "An error occurred",
        //     };
        //   }
        // }}
      />
    </div>
  );
};

export default CreatePage;
