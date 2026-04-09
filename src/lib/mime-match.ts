/** Match asset MIME (e.g. image/png) against patterns like image/* or image/png */
export function mimeMatches(assetMime: string, patterns: string[]): boolean {
  if (patterns.length === 0) return true;
  const m = assetMime.toLowerCase().trim();
  return patterns.some((p) => {
    const pat = p.toLowerCase().trim();
    if (!pat) return false;
    if (pat.endsWith("/*")) {
      const prefix = pat.slice(0, -1);
      return m.startsWith(prefix);
    }
    return m === pat;
  });
}
