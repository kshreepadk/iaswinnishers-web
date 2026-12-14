// Single source of truth for the two featured programs shown in the home page
// slider and on their own detail pages. Edit copy here and both places update.

// Coach shown on the home page slider. Swap the photo or caption here if a
// different coach should appear on a given program.
export const slideCoach = {
  photo: "/team/vinay-kumar.jpg",
  name: "Vinay Kumar Rajgopal",
  role: "Founder and coach, IAS Winnishers",
};

export const featuredPrograms = [
  {
    slug: "prelims-mastery",
    path: "/programs/prelims-mastery",
    name: "Prelims Mastery Program",
    eyebrow: "Objective Round · Prelims",
    slideTitle: "Prelims Mastery Program",
    slideBody:
      "Timed, full-length mock tests on the actual exam pattern, with detailed error analysis after every attempt and a coach review call after every 3 tests.",
    description:
      "Prelims rewards accuracy under pressure. This program mirrors the actual exam's difficulty and pacing, and every test is followed by a breakdown of exactly which concepts and question types are costing you marks.",
    bullets: [
      "Timed, full-length mock tests on the actual exam pattern",
      "Topic-wise and difficulty-wise error analysis",
      "CSAT-focused practice for aspirants who need it",
      "Coach review call after every 3 tests",
    ],
    status: "Rolling admission",
    facts: [
      { label: "Format", body: "Full-length and sectional tests with instant scoring and topic-wise error analysis." },
      { label: "Best paired with", body: "Foundation to Winning Finish Program, or standalone for revision-stage aspirants." },
    ],
    seoTitle: "UPSC Prelims Mastery Program: Mock Tests and Error Analysis",
    seoDescription:
      "The IAS Winnishers Prelims Mastery Program: timed full-length UPSC Prelims mock tests, topic-wise error analysis, CSAT practice and a coach review call after every 3 tests.",
    courseDescription:
      "UPSC Prelims preparation through timed mock tests, topic-wise and difficulty-wise error analysis, CSAT practice and regular coach review calls.",
    otherSlug: "interview-guidance",
  },
  {
    slug: "interview-guidance",
    path: "/programs/interview-guidance",
    name: "Interview Guidance",
    eyebrow: "Personality Test · Interview",
    slideTitle: "Interview Guidance",
    slideBody:
      "One-on-one DAF review and steady confidence-building conversations, so you walk into the personality test composed and prepared.",
    description:
      "The interview tests composure as much as knowledge. We build that composure first, through one-on-one conversations grounded in your own DAF and background, rather than dropping you into an unfamiliar panel and hoping confidence follows.",
    bullets: [
      "One-on-one DAF review, question by question, with your coach",
      "Steady, ongoing confidence-building conversations",
      "Current affairs and opinion-building sessions",
      "Personalised feedback as your preparation progresses",
    ],
    status: "Seasonal, post-results",
    facts: [
      { label: "Format", body: "One-on-one sessions that build genuine confidence first, grounded in your own DAF." },
      { label: "Also includes", body: "Personality-test preparation and steady confidence coaching." },
    ],
    seoTitle: "UPSC Interview Guidance: DAF Review and Personality Test Coaching",
    seoDescription:
      "UPSC interview guidance from IAS Winnishers: one-on-one DAF review, confidence-building conversations, opinion-building sessions and personalised feedback for the personality test.",
    courseDescription:
      "UPSC personality test preparation through one-on-one DAF review, confidence-building conversations, current affairs and opinion-building sessions.",
    otherSlug: "prelims-mastery",
  },
];

export function getFeaturedProgram(slug) {
  return featuredPrograms.find((p) => p.slug === slug);
}
