import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_COOKIE, verifyAdminSession } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const cookieStore = await cookies();
  const destination = verifyAdminSession(cookieStore.get(ADMIN_COOKIE)?.value)
    ? "/admin/dashboard"
    : "/admin/login";
  redirect(destination);
}
