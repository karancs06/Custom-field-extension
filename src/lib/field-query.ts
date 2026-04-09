/** Split comma-separated query values (e.g. accept=image/png,image/jpeg). */
export function splitCommaParam(
  v: string | string[] | undefined,
): string[] {
  const raw = Array.isArray(v) ? v[0] : v;
  if (!raw || typeof raw !== "string") return [];
  return raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}
