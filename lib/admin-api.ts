import { ADMIN_COOKIE, getCookieValue, isSameOriginRequest, verifyAdminSession } from "@/lib/admin-auth";

export function isAdminApiRequest(request: Request) {
  return verifyAdminSession(getCookieValue(request.headers.get("cookie"), ADMIN_COOKIE));
}

export function isAllowedAdminMutation(request: Request) {
  return isSameOriginRequest(request) && isAdminApiRequest(request);
}

export function getClientAddress(request: Request) {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}
