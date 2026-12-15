/**
 * Builds the in-app URL that returns to the admin matches list at the round
 * (fecha) anchor of the match being edited. Non-relative or missing base
 * paths fall back to the global admin matches list so a stale/external
 * `returnTo` can never navigate outside the app.
 */
export function roundAnchorHref(base: string | undefined, round: number): string {
  const clean = base?.split("#")[0] ?? ""
  const isRelative = clean.startsWith("/") && !clean.startsWith("//")
  const path = isRelative ? clean : "/admin/matches"
  return `${path}#fecha-${round}`
}
