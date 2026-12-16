"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import RequireAuth from "@/components/RequireAuth";
import Sidebar from "@/components/dashboard/Sidebar";
import { useAuth } from "@/providers/AuthProvider";

function Shell({ children }) {
  const { user, role } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <div className="flex w-full">
      <aside className="sticky top-[4.25rem] hidden h-[calc(100vh-4.25rem)] w-72 shrink-0 overflow-y-auto border-r border-line bg-surface lg:block">
        <Sidebar user={user} role={role} />
      </aside>

      {open && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div className="absolute inset-0 bg-black/55" onClick={() => setOpen(false)} />
          <aside className="absolute left-0 top-0 h-full w-72 overflow-y-auto bg-surface shadow-2xl">
            <button className="absolute right-3 top-3 rounded-lg p-1.5 text-muted hover:bg-surface-2" onClick={() => setOpen(false)} aria-label="Close menu"><X size={18} /></button>
            <Sidebar user={user} role={role} onNavigate={() => setOpen(false)} />
          </aside>
        </div>
      )}

      <div className="min-w-0 flex-1">
        <div className="flex items-center border-b border-line px-4 py-3 lg:hidden">
          <button className="btn btn-ghost btn-sm" onClick={() => setOpen(true)} aria-label="Open dashboard menu"><Menu size={16} /> Dashboard menu</button>
        </div>
        <div className="p-4 sm:p-6 lg:p-8">{children}</div>
      </div>
    </div>
  );
}

// RequireAuth wraps the WHOLE dashboard: reloading any /dashboard/* page stays on that page
export default function DashboardLayout({ children }) {
  return (
    <RequireAuth>
      <Shell>{children}</Shell>
    </RequireAuth>
  );
}
