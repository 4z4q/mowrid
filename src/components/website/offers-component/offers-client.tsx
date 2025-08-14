"use client";

import { useState, useMemo } from "react";
import { Sparkles } from "lucide-react";
import { OfferCard } from "@/components/offer-card";
import { SearchFilter } from "@/components/website/services-component/filters/search-filter";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function OffersClientPage({ offers }: any) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");

  const filteredOffers = useMemo(() => {
    return offers.filter((offer) => {
      const matchesSearch =
        offer.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        offer.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesFilter =
        selectedFilter === "all" || offer.category === selectedFilter;
      return matchesSearch && matchesFilter;
    });
  }, [offers, searchQuery, selectedFilter]);

  // Featured offers section
  const featuredOffers = offers.filter((offer) => offer.featured);

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-muted w-full">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
              العروض والخصومات
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              اكتشف أفضل العروض والخصومات على الخدمات
            </p>
            <SearchFilter
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedFilter={selectedFilter}
              setSelectedFilter={setSelectedFilter}
            />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <AnimatePresence>
          {!searchQuery &&
          selectedFilter === "all" &&
          featuredOffers.length > 0 ? (
            <motion.section
              key="featured"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              aria-label="العروض المميزة"
              className="mb-16"
            >
              <h2 className="text-3xl font-bold mb-8 flex items-center gap-2">
                العروض المميزة
                <Sparkles className="h-6 w-6 text-yellow-500" />
              </h2>
              <div
                className={cn(
                  //   featuredOffers.length > 3 &&
                  //     "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3",
                  "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
                  // "grid place-items-center grid-cols-1"
                )}
              >
                {featuredOffers.slice(0, 3).map((offer) => (
                  <OfferCard key={offer.id} offer={offer} />
                ))}
              </div>
            </motion.section>
          ) : null}

          <motion.section
            key="filtered"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            aria-label="كل العروض"
          >
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-2">
              جميع العروض
              <span className="text-muted-foreground text-lg">
                ({filteredOffers.length})
              </span>
            </h2>

            {filteredOffers.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredOffers.map((offer) => (
                  <OfferCard key={offer.id} offer={offer} />
                ))}
              </div>
            ) : (
              <div className="my-12 text-center">
                <h3 className="mb-2 text-xl font-semibold">
                  لا توجد عروض متاحة
                </h3>
                <p className="text-muted-foreground">
                  لا توجد عروض تطابق معايير البحث الحالية. يرجى تعديل الفلاتر
                  وإعادة المحاولة.
                </p>
              </div>
            )}
          </motion.section>
        </AnimatePresence>
      </main>
    </div>
  );
}
