/**
 * Zoho Bookings settings.
 *
 * Paste the main booking page URL from Zoho Bookings (Share → Booking page)
 * into `pageUrl`. Each therapy session and event has its own `zohoUrl`
 * in src/content/. Leave a URL empty and the site shows "Booking opens soon"
 * instead of a calendar.
 */
export const booking = {
  /** Main booking page for the workspace, e.g. https://[workspace].zohobookings.in/ */
  pageUrl: '',
  /** Height of the embedded calendar, in pixels. */
  embedHeight: 760,
};

/** Only Zoho Bookings addresses may be embedded on the site. */
const ALLOWED_HOSTS = [/\.zohobookings\.in$/, /\.zohobookings\.com$/, /^bookings\.zoho\.(in|com)$/];

/**
 * Returns a safe https URL for a Zoho Bookings page, or null if the value
 * is empty. Fails the build on anything else, so a typo or a wrong link
 * never reaches the live site.
 */
export function zohoBookingUrl(raw: string | undefined): string | null {
  const value = raw?.trim();
  if (!value) return null;
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error(`Booking link is not a valid URL: "${value}"`);
  }
  if (url.protocol !== 'https:' || !ALLOWED_HOSTS.some((re) => re.test(url.hostname))) {
    throw new Error(`Booking link must be an https Zoho Bookings address, got: "${value}"`);
  }
  return url.toString();
}
