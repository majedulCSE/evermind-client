"use client";

import RequireAuth from "@/components/RequireAuth";

// every /dashboard/admin/* page is admin only (the API enforces it too)
export default function AdminLayout({ children }) {
  return <RequireAuth roles={["admin"]}>{children}</RequireAuth>;
}
