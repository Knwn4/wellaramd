/**
 * The Meta dataset ("WellaraMD Web" in Events Manager) the site reports to.
 *
 * A pixel id is not a secret: it ships in the page source. It lives here so the
 * browser pixel and the /api/capi relay always agree. The env var still wins, so
 * a test dataset can be swapped in without a code change.
 *
 * Outside production the fallback is a dummy id. Local development and tests
 * must never send events to the real dataset.
 */
export const META_PIXEL_ID: string =
  process.env.NEXT_PUBLIC_META_PIXEL_ID ||
  (process.env.NODE_ENV === "production" ? "1174867678436266" : "000000000000000");
