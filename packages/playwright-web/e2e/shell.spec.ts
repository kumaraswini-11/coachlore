import { expect, test } from "@playwright/test"

import { expectAccessible } from "./axe"

// Spec 001, criterion 2: the shell's landmarks and navigation — the bottom
// tabs below 1024 px, the sidebar from 1024 px, one labelled nav landmark
// exposed at a time, the skip link first, one main, the footer — in both
// languages.

const STRINGS = {
  en: { mainNav: "Main", dex: "Dex", skip: "Skip to content" },
  hi: { mainNav: "मुख्य", dex: "डेक्स", skip: "सीधे सामग्री पर जाएँ" },
} as const

for (const [locale, strings] of Object.entries(STRINGS)) {
  test.describe(locale, () => {
    for (const width of [360, 768]) {
      test(`at ${width} px the bottom tabs carry the navigation`, async ({
        page,
      }) => {
        await page.setViewportSize({ width, height: 720 })
        await page.goto(`/${locale}/about`)

        // One navigation landmark, the tabs; the sidebar is hidden with
        // display: none, so it never reaches the accessibility tree.
        const nav = page.getByRole("navigation", { name: strings.mainNav })
        await expect(nav).toHaveCount(1)
        const tab = nav.getByRole("link", { name: strings.dex })
        await expect(tab).toBeVisible()
        // The fixed bar sits at the viewport's bottom edge.
        const box = await tab.boundingBox()
        expect(box!.y + box!.height).toBeGreaterThan(720 - 80)

        // One banner, one main, one contentinfo.
        await expect(page.getByRole("banner")).toHaveCount(1)
        await expect(page.getByRole("main")).toHaveCount(1)
        await expect(page.getByRole("contentinfo")).toHaveCount(1)

        // The tab opens the Dex.
        await tab.click()
        await expect(page).toHaveURL(new RegExp(`/${locale}/dex`))
      })
    }

    for (const width of [1024, 1440]) {
      test(`at ${width} px the sidebar carries the navigation`, async ({
        page,
      }) => {
        await page.setViewportSize({ width, height: 800 })
        await page.goto(`/${locale}/about`)

        const nav = page.getByRole("navigation", { name: strings.mainNav })
        await expect(nav).toHaveCount(1)
        const item = nav.getByRole("link", { name: strings.dex })
        await expect(item).toBeVisible()
        // The sidebar's column: the item sits at the page's start edge,
        // beside the content, nowhere near the bottom.
        const box = await item.boundingBox()
        expect(box!.x).toBeLessThan(280)
        expect(box!.y).toBeLessThan(400)

        await item.click()
        await expect(page).toHaveURL(new RegExp(`/${locale}/dex`))
      })
    }

    test("the current item is marked on its page only", async ({ page }) => {
      await page.goto(`/${locale}/dex`)
      await expect(
        page
          .getByRole("navigation", { name: strings.mainNav })
          .getByRole("link", { name: strings.dex })
      ).toHaveAttribute("aria-current", "page")

      await page.goto(`/${locale}/about`)
      await expect(
        page
          .getByRole("navigation", { name: strings.mainNav })
          .getByRole("link", { name: strings.dex })
      ).not.toHaveAttribute("aria-current", "page")
    })

    test("the skip link is the first focusable element", async ({
      page,
      browserName,
    }) => {
      // WebKit, like Safari by default, moves focus with Tab through fields
      // only; the order is proved in Chromium (keyboard.spec.ts).
      test.skip(browserName === "webkit", "Tab skips links in WebKit")

      await page.goto(`/${locale}/dex`)
      await page.keyboard.press("Tab")
      await expect(page.getByRole("link", { name: strings.skip })).toBeFocused()
    })

    test("the shell on /dex is accessible", async ({ page }) => {
      await page.goto(`/${locale}/dex`)
      await expectAccessible(page)
    })
  })
}
