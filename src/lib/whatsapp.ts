import { site } from "./site";

/** wa.me wants the number in international format with no "+", spaces or leading zero. */
export const whatsappNumber = site.phoneHref.replace(/\D/g, "");

/** Bare chat link with no pre-filled text (footer, contact page, AI-facing data). */
export const whatsappUrl = `https://wa.me/${whatsappNumber}`;

/**
 * Pre-filled opening message for the floating button.
 *
 * `enquiry` is what a visitor to this page is most likely asking about, phrased
 * to follow "I'm enquiring about", e.g. "a loft conversion" or "building work in
 * Watford". The page URL goes on the end so the office can see exactly which
 * page (and so which service or area) the chat started from, even when the
 * visitor deletes or rewrites the opening line.
 */
export function whatsappMessage(pagePath: string, enquiry?: string): string {
  const opener = enquiry
    ? `Hi ${site.name}, I'm enquiring about ${enquiry}.`
    : `Hi ${site.name}, I'd like to talk about a project.`;
  const page = new URL(pagePath, site.url).href;
  return `${opener}\n\nSent from ${page}`;
}

export function whatsappHref(pagePath: string, enquiry?: string): string {
  return `${whatsappUrl}?text=${encodeURIComponent(whatsappMessage(pagePath, enquiry))}`;
}
