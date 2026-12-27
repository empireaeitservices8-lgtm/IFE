import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const STATIC_EXTENSIONS =
  /\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico|css|js|map|woff|woff2|ttf|eot)$/i;

export function proxy(req: NextRequest) {
  if (process.env.MAINTENANCE_MODE !== "true") {
    return NextResponse.next();
  }

  const { pathname } = req.nextUrl;

  if (
    pathname === "/maintenance" ||
    pathname.startsWith("/_next") ||
    pathname === "/favicon.ico" ||
    pathname.startsWith("/images/") ||
    pathname.startsWith("/logo/") ||
    pathname === "/api/payments/webhook" ||
    STATIC_EXTENSIONS.test(pathname)
  ) {
    return NextResponse.next();
  }

  if (pathname.startsWith("/api/")) {
    return NextResponse.json(
      {
        success: false,
        message: "Service Unavailable - Website Under Maintenance",
      },
      {
        status: 503,
        headers: {
          "Retry-After": "3600",
          "Cache-Control": "no-store, no-cache, must-revalidate",
        },
      }
    );
  }

  const maintenanceUrl = new URL("/maintenance", req.url);
  return NextResponse.rewrite(maintenanceUrl, {
    status: 503,
    headers: {
      "Retry-After": "3600",
      "Cache-Control": "no-store, no-cache, must-revalidate",
    },
  });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};

