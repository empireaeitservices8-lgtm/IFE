/**
 * Formats a venue's display location without trailing commas when city is omitted.
 */
export function formatVenueLocation(
  venue?: { name?: string | null; city?: string | null } | null,
  fallback = "Venue to be announced"
): string {
  if (!venue) return fallback;
  const parts = [venue.name?.trim(), venue.city?.trim()].filter(Boolean);
  return parts.length > 0 ? parts.join(", ") : fallback;
}

