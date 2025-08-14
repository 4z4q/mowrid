import { Metadata } from "next";
import OffersClientPage from "@/components/website/offers-component/offers-client";
import { getAllOffers } from "@/database/actions/offer-action";
import { offers } from "@/utils/offers-data";

export const metadata: Metadata = {
  title: "عروض مناسبات في إب - خصومات على القاعات والخدمات | لحظات",
  description:
    "استفد من أحدث العروض على قاعات الأفراح وخدمات المناسبات في إب. خصومات حصرية على التصوير، الزفات، الديكور وأكثر عبر منصة لحظات.",
  keywords: [
    "عروض أعراس إب",
    "خصومات قاعات إب",
    "عروض زفات",
    "عروض تصوير مناسبات",
    "لحظات",
    "خدمات مناسبات إب",
  ],
  alternates: {
    canonical: "https://booking-halls.vercel.app/offers",
  },
};

export default async function OffersPage() {
  // const offers = await getAllOffers();
  return <OffersClientPage offers={offers} />;
}
