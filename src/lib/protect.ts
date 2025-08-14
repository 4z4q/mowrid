import { redirect } from "next/navigation";
import { auth } from "../../auth";

export default async function protectPage(redirectUrl: string) {
  const session = await auth();
  if (!session) {
    const callbackUrl = encodeURIComponent(redirectUrl); // Encode the callback URL
    redirect(`/sign-in?callbackUrl=${callbackUrl}`); // Redirect to the sign-in page with the callback URL
  }
  return session;
}
