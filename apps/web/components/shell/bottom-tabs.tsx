"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import type { Locale } from "next-intl"

import { cn } from "@workspace/ui/lib/utils"

import {
  isNavItemActive,
  NAV_ITEMS,
  type NavItemKey,
} from "@/components/shell/nav-items"
import { localeHref } from "@/i18n/paths"

/**
 * The bottom tabs (spec 001, "The app shell"): the shell's navigation on a
 * phone, fixed to the viewport's bottom edge below 1024 px, where the
 * sidebar replaces them. Icon and label, the current item marked with
 * `aria-current="page"`; the bar clears a phone's home indicator with the
 * safe-area inset, and `--sticky-bottom` on `<html>` keeps focus and the
 * footer's end clear of it (WCAG 2.4.11). Swapped with the sidebar by CSS
 * breakpoints, not JavaScript, so nothing shifts on load (spec 001's
 * plan). Last in the page's order, where it sits visually.
 */
function BottomTabs({
  locale,
  labels,
  mainNav,
}: {
  locale: Locale
  labels: Record<NavItemKey, string>
  /** The nav landmark's name, "Main" in the page's language. */
  mainNav: string
}) {
  const pathname = usePathname()

  return (
    <nav
      aria-label={mainNav}
      className="fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 lg:hidden"
    >
      <ul className="flex pb-[env(safe-area-inset-bottom)]">
        {NAV_ITEMS.map((item) => {
          const href = localeHref(locale, item.path)
          const active = isNavItemActive(pathname, href)
          return (
            <li key={item.key} className="flex-1">
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-14 flex-col items-center justify-center gap-1 text-xs outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset",
                  active
                    ? "font-medium text-foreground"
                    : "text-muted-foreground"
                )}
              >
                <item.icon aria-hidden className="size-5" />
                <span>{labels[item.key]}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export { BottomTabs }
