"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import type { Locale } from "next-intl"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@workspace/ui/components/shadcn-ui/sidebar"

import {
  isNavItemActive,
  NAV_ITEMS,
  type NavItemKey,
} from "@/components/shell/nav-items"
import { localeHref } from "@/i18n/paths"

/**
 * The sidebar (spec 001, "The app shell"): the shell's navigation from
 * 1024 px, where it replaces the bottom tabs; the two are swapped by CSS
 * breakpoints, not JavaScript, so nothing shifts on load (spec 001's
 * plan). The registry's Sidebar, not collapsible in v1: with
 * `collapsible="none"` it renders its items and nothing of the collapse
 * machinery — the keyboard shortcut's state has no visual effect, and its
 * mobile sheet can never open. Sticky under the top bar, so the nav stays
 * in view on long pages; it isn't one of the spec's sticky bars since it
 * never overlaps the page's content.
 */
function AppSidebar({
  locale,
  labels,
  mainNav,
  toggleSidebar,
}: {
  locale: Locale
  labels: Record<NavItemKey, string>
  /** The nav landmark's name, "Main" in the page's language. */
  mainNav: string
  /** "Show or hide the sidebar"; unreachable while the sidebar can't collapse. */
  toggleSidebar: string
}) {
  const pathname = usePathname()

  return (
    // The provider's wrapper lays out a shadcn page; here it only carries
    // the context, so its box is taken out of the layout. Its title and
    // description name the mobile sheet, which `collapsible="none"` never
    // renders; the landmark's own name covers them.
    <SidebarProvider
      labels={{ toggle: toggleSidebar, title: mainNav, description: mainNav }}
      className="contents"
    >
      <nav
        aria-label={mainNav}
        className="sticky top-(--sticky-top) hidden self-start lg:block"
      >
        <Sidebar
          collapsible="none"
          className="h-[calc(100svh-var(--sticky-top))] border-e"
        >
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupContent>
                <SidebarMenu>
                  {NAV_ITEMS.map((item) => {
                    const href = localeHref(locale, item.path)
                    const active = isNavItemActive(pathname, href)
                    return (
                      <SidebarMenuItem key={item.key}>
                        <SidebarMenuButton
                          render={
                            <Link
                              href={href}
                              aria-current={active ? "page" : undefined}
                            />
                          }
                          isActive={active}
                          size="lg"
                        >
                          <item.icon aria-hidden />
                          <span>{labels[item.key]}</span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    )
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
      </nav>
    </SidebarProvider>
  )
}

export { AppSidebar }
