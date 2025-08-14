import ServiceForm from "@/components/dashboard-components/services-component/form";
import { getServiceByIdWithGallery } from "@/database/actions/service-actions";

export default async function EditPage({ params }: { params: { id: string } }) {
  const { id } = await params;
  const data = await getServiceByIdWithGallery(id);
  // console.log("data", data);

  return (
    <div className=" container w-full h-full py-6">
      <ServiceForm type="EDIT" defaultValues={data}  />
    </div>
  );
}
