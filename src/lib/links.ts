const LEGACY_SITE_ORIGIN = "https://www.divescotty.com";

/** Strips everything but digits, so "(+63) 917 631 2960" becomes "639176312960". */
function digitsOnly(phone: string): string {
  return phone.replace(/\D/g, "");
}

export function telHref(phone: string): string {
  return `tel:+${digitsOnly(phone)}`;
}

export function whatsAppHref(phone: string): string {
  return `https://wa.me/${digitsOnly(phone)}`;
}

export function mapsHref(address: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

/**
 * Inner pages haven't been redesigned yet, so links point at the matching
 * page on the current site.
 */
export function legacyHref(path: string): string {
  return new URL(path, LEGACY_SITE_ORIGIN).toString();
}

export function isExternalHref(href: string): boolean {
  return /^(https?:|tel:|mailto:)/.test(href);
}
