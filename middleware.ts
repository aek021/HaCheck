import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const pathname = req.nextUrl.pathname;
    const isAdminRoute = pathname.startsWith("/admin");
    const isDemoRoute = pathname.startsWith("/dashboard/demo");

    // Demo dashboard is publicly accessible
    if (isDemoRoute) {
      return NextResponse.next();
    }

    // Admin routes require ADMIN role
    if (isAdminRoute && token?.role !== "ADMIN") {
      return NextResponse.redirect(new URL("/auth/signin", req.url));
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        // Demo dashboard is publicly accessible
        if (req.nextUrl.pathname.startsWith("/dashboard/demo")) {
          return true;
        }
        // All other routes in the matcher require authentication
        return !!token;
      },
    },
  }
);

export const config = {
  matcher: [
    "/admin/:path*",
    "/settings/:path*",
    "/reports/:path*",
    "/device-security/:path*",
    "/learning/:path*",
    "/scam-analyzer/:path*",
    "/url-scanner/:path*",
    "/password-checker/:path*",
    "/email-checker/:path*",
    "/ai-advisor/:path*",
    "/emergency/:path*",
    "/contact-expert/:path*",
    "/browser-audit/:path*",
    "/dashboard/:path*",
  ],
};