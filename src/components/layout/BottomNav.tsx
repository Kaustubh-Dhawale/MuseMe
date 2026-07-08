"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Map, Trophy, User } from "lucide-react";

const TABS = [
  { href: "/", label: "Path", icon: Map },
  { href: "/leaderboard", label: "Leaderboard", icon: Trophy },
  { href: "/profile", label: "Profile", icon: User },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-line bg-white">
      <div className="mx-auto flex max-w-md items-stretch justify-around">
        {TABS.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`flex flex-1 flex-col items-center gap-0.5 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] text-[11px] font-extrabold uppercase tracking-wide transition-colors ${
                active ? "text-piano" : "text-muted hover:text-ink"
              }`}
            >
              <span
                className={`rounded-xl px-3 py-1 ${
                  active ? "bg-piano-soft" : ""
                }`}
              >
                <Icon size={24} strokeWidth={2.5} />
              </span>
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
