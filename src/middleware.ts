import NextAuth from "next-auth"
import { authConfig } from "./auth.config"
import { NextRequest } from "next/server"

const { auth } = NextAuth(authConfig);

export default auth((req: NextRequest & { auth: any }) => {
    const { nextUrl } = req;
    const isLoggedIn = !!req.auth;
    const isApiRoute = nextUrl.pathname.startsWith("/api");
    const isDashboardRoute = nextUrl.pathname.startsWith("/dashboard");
    const isLoginRoute = nextUrl.pathname === "/login";

    if (isApiRoute) return;

    if (isLoginRoute && isLoggedIn) {
        return Response.redirect(new URL("/dashboard", nextUrl));
    }

    if (isDashboardRoute && !isLoggedIn) {
        return Response.redirect(new URL("/login", nextUrl));
    }
})

export const config = {
    matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}
