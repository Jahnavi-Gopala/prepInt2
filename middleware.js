import { auth } from "./auth"
import { NextResponse } from "next/server"

export default auth((req) => {
    const isLoggedIn = !!req.auth
    const { nextUrl } = req
    const role = req.auth?.user?.role

    const isApiAuthRoute = nextUrl.pathname.startsWith("/api/auth")
    const isPublicRoute = nextUrl.pathname === "/"
    const isAuthRoute = nextUrl.pathname.startsWith("/sign-in") || nextUrl.pathname.startsWith("/sign-up")
    const isAdminRoute = nextUrl.pathname.startsWith("/admin")

    if (isApiAuthRoute) {
        return undefined
    }

    if (isAuthRoute) {
        if (isLoggedIn) {
            if (role === 'ADMIN') {
                return NextResponse.redirect(new URL("/admin/dashboard", nextUrl))
            }
            return NextResponse.redirect(new URL("/dashboard", nextUrl))
        }
        return undefined
    }

    if (!isLoggedIn && !isPublicRoute) {
        let callbackUrl = nextUrl.pathname
        if (nextUrl.search) {
            callbackUrl += nextUrl.search
        }
        return NextResponse.redirect(new URL(`/sign-in?callbackUrl=${encodeURIComponent(callbackUrl)}`, nextUrl))
    }

    if (isAdminRoute && role !== 'ADMIN') {
        return NextResponse.redirect(new URL("/dashboard", nextUrl))
    }

    return undefined
})

export const config = {
    matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"],
}
