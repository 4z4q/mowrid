"use server";

import { revalidatePath } from "next/cache";
import { auth } from "../../../auth";
import { db } from "../drizzle";
import { vendors } from "../schema/core/vendors";
import {
  serviceAmenities,
  serviceAmenitiesToServices,
  serviceCategories,
  serviceImages,
  services,
} from "../schema/services/services";
import { and, eq, sql } from "drizzle-orm";

export const createService = async (
  data: Partial<typeof services.$inferSelect> & {
    gallery: string[];
    amenities?: string[];
    new_amenities?: string[];
  }
) => {
  const {
    name,
    description,
    location,
    address,
    price,
    category_id,
    gallery,
    amenities,
    new_amenities,
  } = data;
  if (
    !name ||
    !description ||
    !location ||
    !category_id ||
    !price ||
    !gallery ||
    !address
  ) {
    return {
      success: false,
      error: "Invalid input data",
      statusCode: 400,
    };
  }

  try {
    const user = await auth();
    if (!user?.user?.id) {
      return {
        success: false,
        error: "Authentication required",
        statusCode: 401,
      };
    }

    const [vendor] = await db
      .select()
      .from(vendors)
      .where(eq(vendors.user_id, user.user.id))
      .limit(1);

    if (!vendor) {
      return {
        success: false,
        error: "Vendor profile not found",
        statusCode: 404,
      };
    }

    const [newService] = await db
      .insert(services)
      .values({
        name: name,
        description: description,
        location: location,
        address: address,
        price: price,
        category_id: category_id,
        vendor_id: vendor.id,
      })
      .returning({ id: services.id });

    const serviceId = newService.id;

    let hasError: boolean = false;

    // 2. رفع الصور
    try {
      await db.insert(serviceImages).values(
        gallery.map((url, index) => ({
          service_id: serviceId,
          url,
          is_primary: index === 0,
          order: index,
        }))
      );
    } catch (err) {
      hasError = true;
      console.error("❌ Failed to save images for service:", serviceId, err);
    }

    // 3. ربط المرافق
    try {
      const amenitiesError = await handleAmenities(
        serviceId,
        amenities,
        new_amenities
      );
      if (amenitiesError) {
        hasError = true;
        console.error("❌ Amenities error:", amenitiesError);
      }
    } catch (err) {
      hasError = true;
      console.error("❌ Amenities unexpected error:", err);
    }

    // 4. تحديث حالة الخدمة حسب النتيجة
    await db
      .update(services)
      .set({ status: hasError ? "rejected" : "pending" })
      .where(eq(services.id, serviceId));

    return {
      success: true,
      message: hasError
        ? "تم إنشاء الخدمة لكن مع بعض المشاكل (تم تعيين الحالة إلى 'error')"
        : "تم إنشاء الخدمة بنجاح",
      serviceId,
      statusCode: hasError ? 207 : 201, // 207 = multi-status
    };
  } catch (error) {
    console.error("❌ Service creation error:", error);
    return {
      success: false,
      error: "Internal server error",
      statusCode: 500,
    };
  }
};

async function handleAmenities(
  serviceId: string,
  amenities: string[] = [],
  newAmenities: string[] = []
) {
  const inserted = newAmenities.length
    ? await db
        .insert(serviceAmenities)
        .values(newAmenities.map((name) => ({ name })))
        .returning({ id: serviceAmenities.id })
    : [];

  const allAmenityIds = [...amenities, ...inserted.map((a) => a.id)];

  if (allAmenityIds.length === 0) return null;

  await db.insert(serviceAmenitiesToServices).values(
    allAmenityIds.map((amenityId) => ({
      service_id: serviceId,
      amenity_id: amenityId,
    }))
  );

  return null;
}

export const getServicesByCategory = async (category: string) => {
  try {
    const servicesByCategory = await db
      .select({
        id: services.id,
        name: services.name,
        description: services.description,
        location: services.location,
        address: services.address,
        price: services.price,
        capacity: services.capacity,
        ratingAvg: services.rating_avg,
        reviewCount: services.review_count,
        status: services.status,
        createdAt: services.created_at,
        vendorId: services.vendor_id,
        category: serviceCategories.type,
        primaryImage: serviceImages.url,
      })
      .from(services)
      .leftJoin(
        serviceCategories,
        eq(services.category_id, serviceCategories.id)
      )
      .leftJoin(
        serviceImages,
        and(
          eq(serviceImages.service_id, services.id),
          eq(serviceImages.is_primary, true)
        )
      )
      .where(eq(serviceCategories.type, category))
      .orderBy(services.created_at);

    return servicesByCategory;
  } catch (error) {
    console.error("خطأ أثناء جلب الخدمات حسب الفئة:", error);
    return [];
  }
};

export const getAllServices = async () => {
  try {
    const servicesWithDetails = await db
      .select({
        id: services.id,
        name: services.name,
        description: services.description,
        location: services.location,
        address: services.address,
        price: services.price,
        capacity: services.capacity,
        ratingAvg: services.rating_avg,
        reviewCount: services.review_count,
        status: services.status,
        createdAt: services.created_at,
        vendorId: services.vendor_id,
        category: serviceCategories.type,
        primaryImage: serviceImages.url,
        amenities: sql<string[]>`array_agg(distinct ${serviceAmenities.name})`,
      })
      .from(services)
      // انضمام للفئة
      .leftJoin(
        serviceCategories,
        eq(services.category_id, serviceCategories.id)
      )
      // انضمام لصورة الخدمة الرئيسية
      .leftJoin(
        serviceImages,
        and(
          eq(serviceImages.service_id, services.id),
          eq(serviceImages.is_primary, true)
        )
      )
      // ربط الخدمات بالمرافق
      .leftJoin(
        serviceAmenitiesToServices,
        eq(serviceAmenitiesToServices.service_id, services.id)
      )
      .leftJoin(
        serviceAmenities,
        eq(serviceAmenities.id, serviceAmenitiesToServices.amenity_id)
      )
      // تصفية الخدمات حسب الحالة مثلاً
      // .where(eq(services.status, "approved"))
      // تجميع النتائج
      .groupBy(services.id, serviceCategories.type, serviceImages.url)
      // ترتيب حسب الأحدث
      .orderBy(services.created_at);

    return servicesWithDetails;
  } catch (error) {
    console.error("خطأ أثناء جلب الخدمات:", error);
    return [];
  }
};

export const getServiceByIdWithGallery = async (serviceId: string) => {
  try {
    const service = await db
      .select({
        id: services.id,
        name: services.name,
        description: services.description,
        price: services.price,
        booking_type: services.booking_type,
        location: services.location,
        address: services.address,
        capacity: services.capacity,
        ratingAvg: services.rating_avg,
        reviewCount: services.review_count,
        status: services.status,
        createdAt: services.created_at,
        category: serviceCategories.type,
        category_id: services.category_id,

        amenities: sql<string[]>`array_agg(distinct ${serviceAmenities.name})`, // distinct used to avoid duplicates
        images: sql<string[]>`array_agg(distinct ${serviceImages.url})`,
      })
      .from(services)
      .where(eq(services.id, serviceId))
      .leftJoin(
        serviceCategories,
        eq(services.category_id, serviceCategories.id)
      )
      .leftJoin(serviceImages, eq(serviceImages.service_id, services.id))
      .leftJoin(
        serviceAmenitiesToServices,
        eq(serviceAmenitiesToServices.service_id, services.id)
      )
      .leftJoin(
        serviceAmenities,
        eq(serviceAmenities.id, serviceAmenitiesToServices.amenity_id)
      )
      .groupBy(services.id, serviceCategories.type);

    return service[0] || null;
  } catch (error) {
    console.error("خطأ أثناء جلب الخدمات:", error);
    return [];
  }
};

export const updateToService = async (
  data: Partial<typeof services.$inferSelect | null> & { gallery: string[] }
) => {
  try {
    // console.log("Updating service with data:", data);
    return {
      success: true,
      message: "Service updated successfully",
    };
  } catch {
    console.error("Error updating service:");
    return {
      success: false,
      error: "Error updating service",
    };
  }
};

export const deleteService = async (serviceId: string) => {
  try {
    if (!serviceId) {
      return {
        success: false,
        error: "Service ID is required",
      };
    }

    await db.delete(services).where(eq(services.id, serviceId));
    revalidatePath("/dashboard/services");
    return {
      success: true,
      message: "Service deleted successfully",
    };
  } catch {
    console.error("Error deleting service:");
    return {
      success: false,
      error: "Error deleting service",
    };
  }
};

export const getServiceCategories = async () => {
  try {
    const categories = await db.select().from(serviceCategories).limit(5);

    return categories;
  } catch (error) {
    console.error("خطأ أثناء جلب التصنيفات:", error);
    return [];
  }
};

export const getServiceAmenities = async () => {
  try {
    const amenities = await db
      .select({ id: serviceAmenities.id, name: serviceAmenities.name })
      .from(serviceAmenities)
      .limit(5);

    return amenities;
  } catch (error) {
    console.error("خطأ أثناء جلب المرافق:", error);
    return [];
  }
};

export const getServiceByVendor = async (vendorId: string) => {
  try {
    if (!vendorId) {
      console.error("Vendor ID is required");
      return null;
    }

    const vendor = await db
      .select()
      .from(vendors)
      .where(eq(vendors.user_id, vendorId))
      .limit(1);

    if (!vendor) {
      console.error("Vendor not found");
      return null;
    }

    const service = await db
      .select({
        id: services.id,
        name: services.name,
        description: services.description,
        price: services.price,
        booking_type: services.booking_type,
        location: services.location,
        address: services.address,
        capacity: services.capacity,
        ratingAvg: services.rating_avg,
        reviewCount: services.review_count,
        status: services.status,
        category: serviceCategories.type,
        category_id: services.category_id,
        primaryImage: serviceImages.url,
      })
      .from(services)
      .leftJoin(
        serviceImages,
        and(
          eq(serviceImages.service_id, services.id),
          eq(serviceImages.is_primary, true)
        )
      )
      .leftJoin(
        serviceCategories,
        eq(services.category_id, serviceCategories.id)
      )
      .where(eq(services.vendor_id, vendor[0].id));

    return service;
  } catch (error) {
    console.error("خطأ أثناء جلب الخدمة:", error);
    return null;
  }
};
