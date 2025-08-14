import Hero from "@/components/Hero";
import { services } from "@/constants/services-data";
import { getAllOffers } from "@/database/actions/offer-action";
import { getAllServices } from "@/database/actions/service-actions";
import { offers } from "@/utils/offers-data";

/**
 * Home page component that includes structured data (JSON-LD)
 * for SEO enhancement and renders the main Hero section.
 *
 * This component injects an Organization schema that describes
 * the "لحظات" booking platform, helping search engines understand
 * its services and presence in Ibb, Yemen.
 */
export default async function Home() {
  // const offers = await getAllOffers();
  // const services = (await getAllServices()).slice(0, 5); // Fetching only the first 5 services for performance

  return (
    <>
      {/* Main landing section */}
      <Hero offers={offers} services={services} />
    </>
  );
}
