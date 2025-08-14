interface AuthCredentials {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone?: string;
  role: "client" | "vendor" | "admin";
  // createdAt: Date;
}

interface UserInfo {
  name: string;
  email: string;
  phone?: string;
  password?: string;
  role?: "client" | "vendor" | "admin";
  createdAt?: Date | null;
}

interface BookingModalProps {
  serviceName: string;
  serviceImage?: string;
  servicePrice: number;
  serviceLocation?: string;
  serviceType: string;
  children: React.ReactNode;
  onBookingComplete?: (bookingData: BookingData) => void;
}

interface BookingData {
  serviceId: string;
  date: Date | undefined;
  timeSlot: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  specialRequests: string;
  paymentMethod: string;
}

interface Booking {
  id: string;
  name: string | null;
  date?: string | null;
  time?: { startTime: string; endTime: string } | null;
  location: string | null;
  price: string | null;
  status: "pending" | "confirmed" | "completed" | "cancelled" | null;
  image?: string | null;
}

interface ServicesType {
  id: number;
  name: string;
  location: string;
  price: number;
  capacity: number;
  rating: number;
  type: string;
  image: string;
  description: string;
}

interface ServiceEditFormProps {
  service: {
    id: string;
    title: string;
    description: string;
    category: string;
    price: number;
    pricingType: string;
    city: string;
    address: string;
    images: string[];
    status: string;
  };
}

interface serviceData {
  id: string;
  title: string;
  description: string;
  category: string;
  price: number;
  pricingType: string;
  city: string;
  address: string;
  images: string[];
  status: string;
}

interface DialogDemoProps {
  children: React.ReactNode;
  name: string;
  key: number;
  id: string;
  status: string;
  servicePrice: string;

  firstName: string;
  lastName: string;
  customerEmail: string;
  customerPhon: string;

  serviceName: string;
  start_date: Date | null;
  end_date: Date | null;
  date: Date | null;
  start_time: string | null;
  end_time: string | null;
  totalPrice: number;
  status: string;
  payment_method: string;
  booking_type: string;
  createdAt: Date;
}

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  businessName: string;
  businessDescription: string;
  city: City | "";
  district: District;
  streetName: string;
  nationalId: File | null;
  businessLicense: File | null;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  password?: string;
  confirmPassword?: string;
  businessName?: string;
  businessDescription?: string;
  city?: string;
  district?: string;
  streetName?: string;
  nationalId?: string;
  businessLicense?: string;
}

interface RegisterVendorInput {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  business_name: string;
  city: string;
  district: string;
  street_name: string;
  description: string;
  national_id_image_url: string;
  license_document_url?: string;
  category_id?: string;
}
