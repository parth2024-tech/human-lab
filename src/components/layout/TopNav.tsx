"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Brain,
  Activity,
  Network,
  FileUp,
  Skull,
  BookOpen,
  Sun,
  Moon,
} from "lucide-react";
import { useLearning } from "@/components/providers/LearningProvider";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Library", icon: Brain },
  { href: "/body-cascade", label: "Mind-Body", icon: Activity },
  { href: "/explore-map", label: "Neural Map", icon: Network },
  { href: "/books", label: "Books", icon: BookOpen },
  { href: "/myth-graveyard", label: "Myths", icon: Skull },
  { href: "/studio", label: "Studio", icon: FileUp },
];

export function TopNav() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useLearning();

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-[var(--text-primary)] transition-opacity hover:opacity-85"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--accent-cognitive)]">
            <Brain className="h-4 w-4" />
          </span>
          <div className="flex flex-col">
            <span className="font-narrative text-base font-medium tracking-tight leading-none">
              Human Lab
            </span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-secondary)]">
              Mind &amp; Behavior
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/"
                ? pathname === "/" || pathname.startsWith("/lessons")
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-200",
                  active
                    ? "bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)]"
                    : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface)]/60 hover:text-[var(--text-primary)]"
                )}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "twilight"
                ? "Switch to Daylight Linen mode"
                : "Switch to Warm Twilight Study mode"
            }
            title={
              theme === "twilight"
                ? "Daylight Linen Mode"
                : "Warm Twilight Study Mode"
            }
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            {theme === "twilight" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation bar */}
      <div className="flex items-center gap-1 overflow-x-auto no-scrollbar border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1.5 md:hidden">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/"
              ? pathname === "/" || pathname.startsWith("/lessons")
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium min-h-[40px]",
                active
                  ? "bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)]"
                  : "text-[var(--text-secondary)]"
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </header>
  );
}
