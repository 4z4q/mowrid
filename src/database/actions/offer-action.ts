"use server";

import { eq } from "drizzle-orm";
import { db } from "../drizzle";
import { offers } from "../schema/offers/offers";

export const getAllOffers = async (): Promise<
  (typeof offers.$inferSelect)[]
> => {
  try {
    const allOffers = await db.select().from(offers);
    return allOffers;
  } catch (error) {
    // Log the error with more context
    console.error("Failed to fetch all offers:", {
      error: error instanceof Error ? error.message : "Unknown error",
      timestamp: new Date().toISOString(),
    });

    // Throw a custom error for the caller to handle
    throw new Error("Failed to retrieve offers");
  }
};

export const getOffersById = async (
  id: string
): Promise<typeof offers.$inferSelect | null> => {
  // Input validation
  if (!id || typeof id !== "string" || id.trim().length === 0) {
    console.error("Invalid offer ID provided:", {
      id,
      timestamp: new Date().toISOString(),
    });
    throw new Error("Invalid or missing offer ID");
  }

  try {
    const offer = await db.select().from(offers).where(eq(offers.id, id));

    // Handle case where no offer is found
    if (!offer.length) {
      console.warn("No offer found for ID:", {
        id,
        timestamp: new Date().toISOString(),
      });
      return null;
    }

    return offer[0];
  } catch (error) {
    // Log the error with more context
    console.error("Failed to fetch offer by ID:", {
      id,
      error: error instanceof Error ? error.message : "Unknown error",
      timestamp: new Date().toISOString(),
    });

    // Throw a custom error for the caller to handle
    throw new Error(`Failed to retrieve offer with ID: ${id}`);
  }
};
