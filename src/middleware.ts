// middleware.ts
export { auth as middleware } from "../auth";

export const config = {
  // This middleware will run for all paths that match the specified patterns
  matcher: ["/account/:path*", "/bookings/:path*" , "/dashboard/:path*", "/admin/:path*"]
   ,
};

console.log("Middleware is running for request");
