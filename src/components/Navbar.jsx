"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, Sun, Moon, LogOut, LayoutDashboard, UserRound, Star, ChevronDown } from "lucide-react";
import Logo from "@/components/Logo";
import { Avatar } from "@/components/ui/kit";
import { useTheme } from "@/components/ThemeProvider";
import { useAuth } from "@/providers/AuthProvider";
import { notify } from "@/lib/notify";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const { user, isPremium, loading, logout } = useAuth();
  const [menu, setMenu] = useState(false);
  const [drop, setDrop] = useState(false);

  // the profile dropdown closes on any outside click or Escape
  useEffect(() => {
    if (!drop) return;
    const close = () => setDrop(false);
    const esc = (e) => e.key === "Escape" && setDrop(false);
    document.addEventListener("click", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", esc);
    };
  }, [drop]);

  const links = [
    { name: "Home", href: "/" },
    ...(user ? [{ name: "Add Lesson", href: "/dashboard/add-lesson" }, { name: "My Lessons", href: "/dashboard/my-lessons" }] : []),
    { name: "Public Lessons", href: "/lessons" },
    ...(user && !isPremium ? [{ name: "Upgrade", href: "/pricing" }] : []),
  ];
  const active = (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  const handleLogout = async () => {
    await logout();
    setDrop(false);
    setMenu(false);
    notify.success("Logged out successfully");
    router.push("/");
  };

  const linkCls = (href) =>
    `rounded-lg px-3 py-2 text-sm font-semibold transition ${active(href) ? "bg-surface-2 text-ink" : "text-muted hover:text-ink"}`;

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/90 backdrop-blur">
      <div className="mx-auto flex h-[4.25rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {links.map((l) => <Link key={l.href} href={l.href} className={linkCls(l.href)}>{l.name}</Link>)}
        </nav>

        <div className="flex items-center gap-2">
          {user && isPremium && <span className="badge hidden bg-warn-bg text-warn-fg sm:inline-flex"><Star size={11} fill="currentColor" /> Premium</span>}

          <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")} className="rounded-xl border border-line bg-surface p-2.5 hover:bg-surface-2" aria-label="Toggle dark mode">
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <div className="hidden items-center gap-2 lg:flex">
            {loading ? null : user ? (
              <div className="relative">
                <button
                  onClick={(e) => { e.stopPropagation(); setDrop(!drop); }}
                  className="flex items-center gap-2 rounded-xl border border-line bg-surface py-1 pl-1 pr-2.5 hover:bg-surface-2"
                  aria-haspopup="menu" aria-expanded={drop}
                >
                  <Avatar src={user.photoURL} name={user.name} size={32} />
                  <ChevronDown size={14} className="text-muted" />
                </button>
                {drop && (
                  <div role="menu" className="card absolute right-0 mt-2 w-64 overflow-hidden shadow-xl" onClick={(e) => e.stopPropagation()}>
                    <div className="border-b border-line px-4 py-3">
                      <p className="truncate text-sm font-bold">{user.name}</p>
                      <p className="truncate text-xs text-muted">{user.email}</p>
                    </div>
                    <Link role="menuitem" href="/dashboard/profile" onClick={() => setDrop(false)} className="flex items-center gap-2.5 px-4 py-2.5 text-sm hover:bg-surface-2"><UserRound size={16} /> Profile</Link>
                    <Link role="menuitem" href="/dashboard" onClick={() => setDrop(false)} className="flex items-center gap-2.5 px-4 py-2.5 text-sm hover:bg-surface-2"><LayoutDashboard size={16} /> Dashboard</Link>
                    <button role="menuitem" onClick={handleLogout} className="flex w-full items-center gap-2.5 border-t border-line px-4 py-2.5 text-left text-sm font-semibold text-err-fg hover:bg-err-bg"><LogOut size={16} /> Logout</button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link href="/auth/login" className="btn btn-ghost btn-sm">Login</Link>
                <Link href="/auth/register" className="btn btn-primary btn-sm">Sign up</Link>
              </>
            )}
          </div>

          <button className="rounded-xl border border-line bg-surface p-2.5 lg:hidden" onClick={() => setMenu(!menu)} aria-label="Menu" aria-expanded={menu}>
            {menu ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {menu && (
        <div className="border-t border-line bg-bg px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {links.map((l) => <Link key={l.href} href={l.href} onClick={() => setMenu(false)} className={linkCls(l.href)}>{l.name}</Link>)}
          </div>
          <div className="mt-4 flex flex-col gap-2">
            {loading ? null : user ? (
              <>
                <Link href="/dashboard/profile" onClick={() => setMenu(false)} className="btn btn-ghost">Profile</Link>
                <Link href="/dashboard" onClick={() => setMenu(false)} className="btn btn-ghost">Dashboard</Link>
                <button onClick={handleLogout} className="btn btn-danger"><LogOut size={15} /> Logout</button>
              </>
            ) : (
              <>
                <Link href="/auth/login" onClick={() => setMenu(false)} className="btn btn-ghost">Login</Link>
                <Link href="/auth/register" onClick={() => setMenu(false)} className="btn btn-primary">Sign up</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
