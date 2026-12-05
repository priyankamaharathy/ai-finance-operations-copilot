
import { auth } from "@/auth";

export default auth((request) => {
  const isLoggedIn = Boolean(request.auth);
  const pathname = request.nextUrl.pathname;

  const isLoginPage = pathname === "/";

  const protectedRoutes = [
    "/dashboard",
    "/transactions",
    "/reports",
    "/settings",
  ];

  const isProtectedRoute = protectedRoutes.some(
    (route) =>
      pathname === route || pathname.startsWith(`${route}/`),
  );

  // Redirect authenticated users away from the login page.
  if (isLoginPage && isLoggedIn) {
    return Response.redirect(
      new URL("/dashboard", request.nextUrl),
    );
  }

  // Redirect unauthenticated users to the login page.
  if (isProtectedRoute && !isLoggedIn) {
    const loginUrl = new URL("/", request.nextUrl);

    loginUrl.searchParams.set(
      "callbackUrl",
      request.nextUrl.pathname + request.nextUrl.search,
    );

    return Response.redirect(loginUrl);
  }
});

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
