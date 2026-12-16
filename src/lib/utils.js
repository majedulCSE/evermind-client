export const formatDate = (v) =>
  v ? new Date(v).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }) : "";

export const initials = (name = "") =>
  name.split(" ").filter(Boolean).slice(0, 2).map((p) => p[0]?.toUpperCase()).join("") || "U";

// only allow in-app paths (stops open-redirect through ?redirect=)
export const safePath = (p, fallback = "/dashboard") =>
  typeof p === "string" && p.startsWith("/") && !p.startsWith("//") ? p : fallback;

export const loginUrl = (to) => `/auth/login?redirect=${encodeURIComponent(to)}`;

export function hueFrom(str = "") {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) % 360;
  return h;
}

export const shortDay = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
