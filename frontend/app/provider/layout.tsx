"use client";

import { CalendarCheck, CircleHelp, Home, LayoutDashboard, LogOut, MessageSquare, UserRound, type LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { useAuth } from "@/context/AuthContext";

const items: Array<{ label: string; href: string; icon: LucideIcon }> = [
  { label: "Overview", href: "/provider", icon: LayoutDashboard },
  { label: "My listings", href: "/provider/listings", icon: Home },
  { label: "Reservations", href: "/provider/reservations", icon: CalendarCheck },
  { label: "Inquiries", href: "/provider/inquiries", icon: MessageSquare },
  { label: "My profile", href: "/account-settings", icon: UserRound },
  { label: "Help", href: "/guide#provider", icon: CircleHelp },
];

export default function ProviderLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading, logout } = useAuth();
  const isProvider = user?.role?.toLowerCase() === "provider";

  useEffect(() => {
    if (loading || isProvider) return;
    if (!user) router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
    else router.replace(user.role?.toLowerCase() === "admin" ? "/admin" : "/profile");
  }, [isProvider, loading, pathname, router, user]);

  if (loading || !isProvider) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-stone-100 px-4">
        <p role="status" className="rounded-lg border border-stone-200 bg-white px-6 py-4 text-sm font-medium text-stone-600">Checking your account...</p>
      </div>
    );
  }

  const isActive = (href: string) => (href === "/provider" ? pathname === href : pathname.startsWith(href));
  const linkClass = (href: string) =>
    `flex min-h-11 shrink-0 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors ${
      isActive(href) ? "bg-emerald-50 text-emerald-800" : "text-stone-600 hover:bg-stone-100 hover:text-stone-950"
    }`;

  return (
    <div className="min-h-screen bg-stone-100 text-stone-950 md:flex">
      <aside className="border-stone-200 bg-white md:sticky md:top-0 md:flex md:h-screen md:w-64 md:shrink-0 md:flex-col md:border-r">
        <div className="flex h-14 items-center justify-between border-b border-stone-200 px-4">
          <Link href="/" className="flex items-center gap-2 text-sm font-semibold">
            <Image src="/logo/pahuna-logo-clean.svg" alt="Pahuna" width={788} height={422} className="h-9 w-auto" />
            for partners
          </Link>
          <button type="button" onClick={() => logout("/login")} className="min-h-11 px-2 text-sm font-semibold text-red-700 md:hidden">Logout</button>
        </div>
        <nav aria-label="Service provider" className="flex gap-1 overflow-x-auto border-b border-stone-200 px-3 py-2 md:flex-1 md:flex-col md:border-0 md:py-4">
          {items.map(({ label, href, icon: Icon }) => (
            <Link key={href} href={href} aria-current={isActive(href) ? "page" : undefined} className={linkClass(href)}>
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              {label}
            </Link>
          ))}
        </nav>
        <div className="hidden border-t border-stone-200 p-3 md:block">
          <p className="truncate px-3 pb-2 text-sm text-stone-600">{user?.fullName}</p>
          <button type="button" onClick={() => logout("/login")} className="flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-sm font-semibold text-red-700 hover:bg-red-50">
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Logout
          </button>
        </div>
      </aside>
      <div className="min-w-0 flex-1 p-4 md:p-8">
        <div className="mx-auto max-w-5xl space-y-6">{children}</div>
      </div>
    </div>
  );
}
