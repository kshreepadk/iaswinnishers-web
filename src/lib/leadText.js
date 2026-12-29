// Shared wording for the instant alerts sent to the site owner (Telegram, email).

export function friendlySource(source) {
  if (!source) return "Unknown";
  if (source === "contact-form") return "Contact form (counselling call)";
  if (source === "blog-newsletter") return "Blog newsletter";
  if (source === "prelims-mastery-session") return "Prelims Mastery 1-on-1 session booking";
  if (source === "quiz-waitlist") return "Quiz waitlist";
  if (source === "current-affairs-waitlist") return "Current affairs waitlist";
  if (source.startsWith("resources-")) {
    return "Resource download: " + source.replace("resources-", "").replace(/-/g, " ");
  }
  return source;
}

export function buildLeadLines({ name, email, phone, stage, message, source }) {
  const lines = [
    ["Source", friendlySource(source)],
    ["Name", name || "-"],
  ];
  if (phone) lines.push(["Phone", phone]);
  if (email) lines.push(["Email", email]);
  if (stage) lines.push(["Stage", stage]);
  if (message) lines.push(["Message", message]);
  return lines;
}

export function buildLeadText(lead) {
  return (
    "New enquiry on iaswinnishers.com\n\n" +
    buildLeadLines(lead)
      .map(([k, v]) => `${k}: ${v}`)
      .join("\n")
  );
}
