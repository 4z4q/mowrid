import { ServiceFormValues } from "@/lib/validation";

export const emptyService: ServiceFormValues = {
  name: "",
  description: "",
  category_id: "",
  price: 0,
  booking_type: "day",
  address: "",
  location: "",
  amenities: [],
  images: [],
  min_duration: 1,
};
