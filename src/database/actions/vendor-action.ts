"use server";

import { eq } from "drizzle-orm";
import { db } from "../drizzle";
import { vendors } from "../schema/core/vendors";
import { users } from "../schema/core/users";
import { hash } from "bcryptjs";

const SALT_ROUNDS = 10;

export const createVendor = async (
  input: RegisterVendorInput
): Promise<{ success: boolean; error?: string }> => {
  let createdUserId: string | undefined;

  try {
    const {
      firstName,
      lastName,
      email,
      phone,
      password,
      business_name,
      city,
      district,
      street_name,
      description,
      national_id_image_url,
      license_document_url,
    } = input;

    const existingUser = await db.query.users.findFirst({
      where: eq(users.email, email),
    });

    if (existingUser) {
      return { success: false, error: "البريد الإلكتروني مستخدم مسبقًا." };
    }

    const hashedPassword = await hash(password, SALT_ROUNDS);

    const [newUser] = await db
      .insert(users)
      .values({
        firstName,
        lastName,
        email,
        phone,
        password: hashedPassword,
        role: "vendor",
      })
      .returning({ id: users.id });

    if (!newUser?.id) {
      return { success: false, error: "فشل في إنشاء المستخدم." };
    }

    createdUserId = newUser.id;

    const [newVendor] = await db
      .insert(vendors)
      .values({
        user_id: createdUserId,
        business_name,
        city,
        district,
        street_name,
        description,
        national_id_image_url,
        license_document_url: license_document_url || "",
      })
      .returning({ id: vendors.id });

    if (!newVendor?.id) {
      await db.delete(users).where(eq(users.id, createdUserId));
      return { success: false, error: "فشل في إنشاء حساب المزود." };
    }

    return { success: true };
  } catch (error) {
    console.error("❌ خطأ أثناء إنشاء المزود:", error);

    if (createdUserId) {
      try {
        await db.delete(users).where(eq(users.id, createdUserId));
        console.log(`🧹 تم حذف المستخدم ${createdUserId} بعد الفشل`);
      } catch (deleteError) {
        console.error("⚠️ فشل حذف المستخدم:", deleteError);
      }
    }

    return {
      success: false,
      error: error.message || "حدث خطأ غير متوقع أثناء التسجيل. حاول لاحقًا.",
    };
  }
};

export const getPendingVendors = async () => {
  try {
    const pendingVendors = await db
      .select({
        id: vendors.id,
        firstName: users.firstName,
        lastName: users.lastName,
        email: users.email,
        phone: users.phone,
        business_name: vendors.business_name,
        city: vendors.city,
        district: vendors.district,
        street_name: vendors.street_name,
        description: vendors.description,
        national_id_image_url: vendors.national_id_image_url,
        license_document_url: vendors.license_document_url,
        status: vendors.status,
      })
      .from(vendors)
      .leftJoin(users, eq(vendors.user_id, users.id))
      .where(eq(vendors.status, "pending"));

    return pendingVendors;
  } catch (error) {
    console.error("❌ خطأ أثناء جلب المزودين المعلقين:", error);
    return [];
  }
};

export const updateVendorStatus = async (
  vendorId: string,
  status: "approved" | "rejected"
) => {
  try {
    const [updatedVendor] = await db
      .update(vendors)
      .set({ status })
      .where(eq(vendors.id, vendorId))
      .returning({ id: vendors.id, status: vendors.status });

    if (!updatedVendor) {
      throw new Error("فشل في تحديث حالة المزود.");
    }

    return { success: true, vendor: updatedVendor };
  } catch (error) {
    console.error("❌ خطأ أثناء تحديث حالة المزود:", error);
    return { success: false, error: error.message || "حدث خطأ غير متوقع." };
  }
};
