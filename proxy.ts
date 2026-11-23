import { NextResponse, type NextRequest } from "next/server";
import { readSiteMode } from "@/lib/studio-settings";

export async function proxy(request: NextRequest) {
  if ((await readSiteMode()) !== "coming_soon") return NextResponse.next();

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
