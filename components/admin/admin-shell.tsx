"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import {
  LayoutDashboard,
  Gamepad2,
  ScrollText,
  UserCog,
  Trophy,
  Settings,
  ExternalLink,
  LogOut,
  Terminal,
} from "lucide-react";
import { logoutAction } from "@/app/admin/actions";

const NAV_ITEMS = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/admin/games", label: "Game Manager", icon: Gamepad2, exact: false },
  {
    href: "/admin/devlogs",
    label: "Quest Log / Devlogs",
    icon: ScrollText,
    exact: false,
  },
  {
    href: "/admin/character",
    label: "Character & Skills",
    icon: UserCog,
    exact: false,
  },
  {
    href: "/admin/journey",
    label: "Background & Trophies",
    icon: Trophy,
    exact: false,
  },
  {
    href: "/admin/settings",
    label: "Site & Social Config",
    icon: Settings,
    exact: false,
  },
];

export function AdminShell({
  adminEmail,
  children,
}: {
  adminEmail: string;
  children: ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#121520] text-[#F4F4F6] flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full shrink-0 border-b-2 border-[#36415E] bg-[#0D1019] md:w-64 md:border-b-0 md:border-r-2">
        <div className="flex h-full flex-col justify-between p-4">
          <div>
            <Link
              href="/admin"
              className="flex items-center gap-2.5 border-b-2 border-[#232A3D] pb-4"
            >
              <div className="flex h-8 w-8 items-center justify-center border-2 border-[#FFB800] bg-[#FFB800]/10 text-[#FFB800]">
                <Terminal className="h-4 w-4" />
              </div>
              <div>
                <p className="font-pixel text-[10px] text-[#FFB800]">
                  PIXEL CMS
                </p>
                <p className="font-mono text-[11px] text-[#6E7A99]">
                  Admin Dashboard
                </p>
              </div>
            </Link>

            <nav className="mt-4 flex flex-row gap-1 overflow-x-auto pb-2 md:flex-col md:overflow-visible md:pb-0">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = item.exact
                  ? pathname === item.href
                  : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex shrink-0 items-center gap-2.5 border-2 px-3 py-2 font-mono text-xs transition-colors ${
                      active
                        ? "border-[#FFB800] bg-[#FFB800]/10 text-[#FFB800]"
                        : "border-transparent text-[#98A2BD] hover:border-[#36415E] hover:bg-[#1A1F2E] hover:text-[#F4F4F6]"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="mt-4 hidden border-t-2 border-[#232A3D] pt-4 md:block space-y-2">
            <p className="truncate font-mono text-[11px] text-[#6E7A99]">
              Signed in: {adminEmail}
            </p>
            <Link
              href="/"
              target="_blank"
              className="flex items-center gap-2 border-2 border-[#36415E] bg-[#1A1F2E] px-3 py-2 font-mono text-xs text-[#2CE8A2] hover:border-[#2CE8A2]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              View Public Site
            </Link>
            <form action={logoutAction}>
              <button
                type="submit"
                className="flex w-full items-center gap-2 border-2 border-[#36415E] bg-[#1A1F2E] px-3 py-2 font-mono text-xs text-[#FF6B9D] hover:border-[#FF6B9D]"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </button>
            </form>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0">
        {/* Mobile quick bar */}
        <div className="flex items-center justify-between border-b-2 border-[#232A3D] bg-[#141824] px-4 py-2 md:hidden">
          <span className="truncate font-mono text-[11px] text-[#6E7A99]">
            {adminEmail}
          </span>
          <div className="flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="font-mono text-xs text-[#2CE8A2] underline"
            >
              Public Site
            </Link>
            <form action={logoutAction}>
              <button
                type="submit"
                className="font-mono text-xs text-[#FF6B9D] underline"
              >
                Logout
              </button>
            </form>
          </div>
        </div>

        <main className="mx-auto max-w-6xl p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
