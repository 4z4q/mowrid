import { ProductsAndFilter } from "@/components/website/services-component/products-filter";
import { services } from "@/constants/services-data";

export default async function ServicesPage() {
  // const params = useSearchParams();
  // const [query, setQuery] = useState("");
  // const [arabicCategoryName, setArabicCategoryName] = useState("");
  // const query = params.get("query") || "";
  // const services = await getAllServices();
  // const arabicCategoryName = getCategoryNameInArabic(query);

  return (
    <div className="bg-background container mx-auto px-4 py-12 ">
      <ProductsAndFilter filteredServices={services} />
    </div>
  );
}
