import { Role } from "@prisma/client";
import { withAuth } from "next-auth/middleware";

export default withAuth({
  callbacks: {
    authorized: ({ req, token }) => {
      if (!token) return false;
      if (req.nextUrl.pathname.startsWith("/dashboard/configuracion")) {
        return token.role === Role.ADMIN;
      }
      return true;
    },
  },
});

export const config = { matcher: ["/dashboard/:path*"] };
