import { BookOpenTextIcon } from "lucide-react"

/**
 * The shell's navigation items, one list the bottom tabs and the sidebar
 * both read (spec 001's plan, "Layout"). An item joins when its spec's
 * route exists, never before (spec 001, criterion 4: no dead controls):
 * Types and Moves with spec 004 (the sidebar only), Team check with 005,
 * Leagues with 007, Me with 006, Ask with 012. The item's label comes from
 * the dictionaries (`shell.nav.<key>`), never from here.
 */
const NAV_ITEMS = [
  {
    key: "dex",
    path: "/dex",
    icon: BookOpenTextIcon,
  },
] as const

type NavItemKey = (typeof NAV_ITEMS)[number]["key"]

/** The item is current on its own address and on every address under it. */
function isNavItemActive(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`)
}

export { isNavItemActive, NAV_ITEMS }
export type { NavItemKey }
