/**
 * Framework tiles all carry the single product accent. Standards used to ship
 * a per-framework palette (emerald, amber, rose, violet), which put three or
 * four hues on the same grid; the accent is the only colour the platform uses
 * for identity, so every tile resolves to it.
 */
const STANDARD_ACCENT_CLASS = "bg-primary"

export function resolveStandardColorClass(_color?: string | null): string {
  return STANDARD_ACCENT_CLASS
}
