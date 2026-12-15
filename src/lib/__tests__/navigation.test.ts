import { describe, it, expect } from "vitest"
import { roundAnchorHref } from "@/lib/navigation"

describe("roundAnchorHref", () => {
  it("appends the round anchor to the return path", () => {
    expect(roundAnchorHref("/admin/matches", 3)).toBe("/admin/matches#fecha-3")
    expect(
      roundAnchorHref("/admin/matches?categoryId=a&leagueId=b", 2),
    ).toBe("/admin/matches?categoryId=a&leagueId=b#fecha-2")
  })

  it("replaces any existing hash on the return path", () => {
    expect(roundAnchorHref("/admin/matches?categoryId=a#fecha-1", 4)).toBe(
      "/admin/matches?categoryId=a#fecha-4",
    )
  })

  it("falls back to the admin matches list for missing or non-relative paths", () => {
    expect(roundAnchorHref(undefined, 5)).toBe("/admin/matches#fecha-5")
    expect(roundAnchorHref("", 5)).toBe("/admin/matches#fecha-5")
    expect(roundAnchorHref("https://example.com/admin/matches", 5)).toBe(
      "/admin/matches#fecha-5",
    )
    expect(roundAnchorHref("//evil.example/x", 5)).toBe("/admin/matches#fecha-5")
  })
})
