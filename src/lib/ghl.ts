export const GHL_ORIGIN = "https://links.newarkfoodfactory.com";

/**
 * GHL forms and surveys post ["set-sticky-contacts", "_ud", ...] to the parent
 * page once a submission saves. Multi-step surveys can post it after every step.
 */
export function isGhlSubmission(e: MessageEvent): boolean {
  return (
    e.origin === GHL_ORIGIN &&
    Array.isArray(e.data) &&
    e.data[0] === "set-sticky-contacts" &&
    e.data[1] === "_ud"
  );
}
