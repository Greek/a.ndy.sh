import { NextRequest, NextResponse } from "next/server";
import { BASE_URL } from "./src/lib/constants";

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};

type Shortlink = {
  id: string;
  url: string;
};

export async function middleware(request: NextRequest) {
  const host = request.headers.get("Host");
  const route = request.nextUrl.pathname.replace("/", "");
  const links: Shortlink[] = [
    {
      id: "git",
      url: "https://github.com/greek",
    },
    { id: "gcc", url: `${BASE_URL}/blog/2023-08-30-install-gcc` },
  ];

  if (host?.startsWith("ndy.sh") || host?.startsWith("r.localhost")) {
    const shortlink: Shortlink | undefined = links.find((l) => {
      return l.id == route;
    });

    if (shortlink == undefined)
      return NextResponse.redirect(new URL(`${BASE_URL}/${route}`), {
        status: 301,
      });

    return NextResponse.redirect(new URL(shortlink.url), { status: 302 });
  }

  return NextResponse.rewrite(request.url);
}
