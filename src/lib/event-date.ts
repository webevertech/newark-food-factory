// Event dates are plain YYYY-MM-DD strings, which parse as midnight UTC.
// Format them in UTC too, or US visitors would see the day before.
export function formatEventDate(
  date: string,
  options: Intl.DateTimeFormatOptions,
): string {
  return new Date(date).toLocaleDateString("en-US", { ...options, timeZone: "UTC" });
}
