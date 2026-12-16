"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, PenLine, BookOpen, Bookmark, UserRound, Users, FileStack, Flag, ShieldCheck } from "lucide-react";
import { Avatar } from "@/components/ui/kit";

const USER_LINKS = [
  { name: "Dashboard Home", href: "/dashboard", icon: LayoutDashboard },
  { name: "Add Lesson", href: "/dashboard/add-lesson", icon: PenLine },
  { name: "My Lessons", href: "/dashboard/my-lessons", icon: BookOpen },
  { name: "My Favorites", href: "/dashboard/my-favorites", icon: Bookmark },
  { name: "Profile", href: "/dashboard/profile", icon: UserRound },
];
const ADMIN_LINKS = [
  { name: "Admin Home", href: "/dashboard/admin", icon: ShieldCheck },
  { name: "Manage Users", href: "/dashboard/admin/manage-users", icon: Users },
  { name: "Manage Lessons", href: "/dashboard/admin/manage-lessons", icon: FileStack },
  { name: "Reported Lessons", href: "/dashboard/admin/reported-lessons", icon: Flag },
  { name: "Admin Profile", href: "/dashboard/admin/profile", icon: UserRound },
];

export default function Sidebar({ user, role, onNavigate }) {
  const pathname = usePathname();
  // exact match for the two "home" links, prefix match for everything else
  const active = (href) => (["/dashboard", "/dashboard/admin"].includes(href) ? pathname === href : pathname.startsWith(href));
  const groups = role === "admin"
    ? [{ title: "Admin", links: ADMIN_LINKS }, { title: "My writing", links: USER_LINKS.slice(1, 4) }]
    : [{ title: "Menu", links: USER_LINKS }];

  return (
    <div className="flex h-full flex-col gap-6 p-5">
      <div className="card flex items-center gap-3 p-4">
        <Avatar src={user?.photoURL} name={user?.name} size={42} />
        <div className="min-w-0">
          <p className="truncate text-sm font-bold">{user?.name}</p>
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-accent">{role}</p>
        </div>
      </div>
      <nav aria-label="Dashboard" className="space-y-5">
        {groups.map((g) => (
          <div key={g.title}>
            <p className="mb-2 px-3 text-[11px] font-extrabold uppercase tracking-wider text-muted">{g.title}</p>
            <div className="space-y-1">
              {g.links.map((l) => (
                <Link key={l.href} href={l.href} onClick={onNavigate} aria-current={active(l.href) ? "page" : undefined}
                  className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${active(l.href) ? "bg-brand text-white shadow-md" : "text-muted hover:bg-surface-2 hover:text-ink"}`}>
                  <l.icon size={18} /> {l.name}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </nav>
    </div>
  );
}
