// Front matter contains calendar dates parsed at midnight UTC.
// Day-month-year avoids the US/European ambiguity of "8/12/2025".
const postDate = new Intl.DateTimeFormat("en-GB", {
  timeZone: "UTC",
  day: "numeric",
  month: "short",
  year: "numeric",
});

export function formatPostDate(date: Date) {
  return postDate.format(date);
}
