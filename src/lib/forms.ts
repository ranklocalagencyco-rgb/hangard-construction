import { site } from "./site";

/**
 * Enquiry delivery via FormSubmit (https://formsubmit.co).
 *
 * Every form on the site POSTs straight to FormSubmit, which emails the
 * submission to INBOX. No backend or API keys. The first submission from a
 * new inbox triggers a one-off activation email that must be confirmed in
 * that inbox before anything is delivered.
 */
export const INBOX = "hangardconstruction@gmail.com";

export const formSubmit = {
  /** POST target for every enquiry form on the site */
  action: `https://formsubmit.co/${INBOX}`,
  /** Where FormSubmit sends the customer after a successful submission (must be absolute) */
  next: new URL("/thank-you", site.url).href,
  /** Email layout. "table" puts each field on its own row */
  template: "table",
  /**
   * FormSubmit's reCAPTCHA interstitial. Off: submissions redirect straight to
   * /thank-you and spam is caught by the honeypot. Flip to true if spam becomes
   * a problem. The customer will then see FormSubmit's captcha page first.
   */
  captcha: false,
} as const;
