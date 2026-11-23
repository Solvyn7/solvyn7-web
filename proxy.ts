import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  if (process.env.SITE_MODE !== "coming_soon") return NextResponse.next();

  const destination = request.nextUrl.clone();
  destination.pathname = "/coming-soon";
  destination.search = "";
  return NextResponse.redirect(destination);
}

export const config = {
  matcher: [
    "/",
    "/about",
    "/services",
    "/process",
    "/pricing",
    "/start",
    "/careers",
    "/contact",
    "/journal/:path*",
    "/products/:path*",
    "/press",
  ],
};
