import { Role } from "@prisma/client";
import { redirect } from "next/navigation";

import { getAuthSession } from "@/auth";

export async function requireDashboardUser() {
  const session = await getAuthSession();
  if (!session?.user?.id) {
    redirect("/login");
  }
  return session.user;
}

export async function requireAdminUser() {
  const user = await requireDashboardUser();
  if (user.role !== Role.ADMIN) {
    redirect("/dashboard");
  }
  return user;
}
