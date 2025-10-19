import { authOptions } from "@/lib/auth"
import { withAuth } from "next-auth/middleware"

export const middleware = withAuth(authOptions)

export const config = {
  matcher: ["/dashboard/:path*", "/bookmarks/:path*"],
}
