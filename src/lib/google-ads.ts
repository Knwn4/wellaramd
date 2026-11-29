/**
 * Google Ads conversion tracking for the "WellaraMD LLC" account (CID 321-336-1139).
 *
 * One conversion action, WM_Booking_Click, created Nov 28 2026: the click from a
 * tracked page through to a MyDose booking link. Category Outbound click, count
 * One, last click, enhanced conversions OFF at the action and the account. It
 * fires on the same click and under the same consent as the Meta Lead, with no
 * value and no parameters. Nothing after that click is ever sent to Google.
 *
 * Neither value is a secret: both ship in the page source. Env vars win so a test
 * account can be swapped in. Outside production the fallback is empty, so local
 * development never loads the tag or reports to the real account.
 */
const prod = process.env.NODE_ENV === "production";

export const GOOGLE_ADS_ID: string =
  process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || (prod ? "AW-18554878159" : "");

export const GOOGLE_ADS_BOOKING_LABEL: string =
  process.env.NEXT_PUBLIC_GOOGLE_ADS_BOOKING_LABEL || (prod ? "x6xfCLb4uMEdEM_x049F" : "");
