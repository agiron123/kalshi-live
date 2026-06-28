"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, MessageSquare, LayoutList } from "lucide-react";
import { WebSocketStatus } from "./WebSocketStatus";

const navItems = [
  { href: "/", label: "Markets", icon: LayoutList },
  { href: "/chat", label: "Chat", icon: MessageSquare },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="h-14 border-b border-[#1E2633] flex items-center px-4 gap-6 bg-[#151A23]">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2 shrink-0">
        <Activity className="w-5 h-5 text-[#00D1A0]" />
        <span className="font-mono font-bold text-lg tracking-tight">
          Kalshi<span className="text-[#00D1A0]">Live</span>
        </span>
      </Link>

      {/* Nav */}
      <nav className="flex items-center gap-1">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                active
                  ? "bg-[#1E2633] text-[#E8ECF1]"
                  : "text-[#6B7A94] hover:text-[#E8ECF1] hover:bg-[#1E2633]/50"
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="flex-1" />

      <WebSocketStatus />
    </header>
  );
}
