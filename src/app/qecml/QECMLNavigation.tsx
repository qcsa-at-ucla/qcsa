"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { qecmlNavigation } from "./qecml-navigation";

export default function QECMLNavigation({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen">
      <header className="fixed inset-x-0 top-0 z-40 border-b-4 border-[#FFCC00] bg-[#990000] text-white shadow-md">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 sm:px-8">
          <nav
            aria-label="QECML pages"
            className="flex min-w-0 flex-1 gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:justify-center"
          >
            {qecmlNavigation.map((item) => {
              const isExternal = "external" in item;
              const isActive =
                !isExternal &&
                (item.slug === "overview"
                  ? pathname === "/qecml"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`));

              return (
                <Link
                  key={item.slug}
                  href={item.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  aria-current={isActive ? "page" : undefined}
                  className={`shrink-0 border-b-4 px-3 py-4 text-xs font-bold uppercase tracking-[0.12em] transition-colors hover:text-[#FFCC00] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#FFCC00] sm:px-4 sm:text-sm ${
                    isActive
                      ? "border-[#FFCC00] text-[#FFCC00]"
                      : "border-transparent text-white/85"
                  }`}
                >
                  {item.label}
                  {isExternal && <span className="sr-only"> (opens in a new tab)</span>}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Spacer so content starts below the fixed bar */}
      <div aria-hidden="true" className="h-[3.75rem]" />

      {children}
    </div>
  );
}
