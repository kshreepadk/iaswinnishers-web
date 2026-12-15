// Single source of truth for the two featured programs shown in the home page
// slider and on their own detail pages. Edit copy here and both places update.

// Shown on every program page and the Programs page. Edit once, updates everywhere.
export const mentorship = {
  title: "Add mentorship to any program",
  body: "Choose mentorship alongside your program and you get a one-to-one coach session every week. Your coach keeps your plan, revision and follow-up steady, and adjusts the plan as you move forward.",
  points: [
    "A weekly one-to-one session with your coach",
    "A plan that is reviewed and adjusted every week",
    "A named person who knows where you stand",
  ],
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
      "CSAT Aptitude & Logical Reasoning for Paper II: concept clarity, speed maths, shortcut methods and timed practice",
      "Useful for KPSC KAS Prelims preparation too, with your coach adjusting the plan",
      "Coach review call after every 3 tests",
    ],
    openTag: "Admissions open now",
    who: [
      "Aspirants heading into Prelims who want practice on the exam pattern",
      "Revision-stage aspirants who need timed tests and honest feedback",
      "Aspirants whose scores have stalled and who want to see exactly why",
    ],
    steps: [
      { title: "Start from where you stand", body: "Your coach looks at your preparation so far and sets a test schedule that fits your calendar." },
      { title: "Take timed tests", body: "Full-length and sectional tests on the exam pattern, so pacing and pressure become familiar." },
      { title: "See what cost you marks", body: "After each test, a topic-wise and difficulty-wise breakdown shows where marks were lost and why." },
      { title: "Review with your coach", body: "A coach review call after every 3 tests turns the findings into clear revision targets." },
      { title: "Repeat and refine", body: "The plan is adjusted as your scores and confidence change, test after test." },
    ],
    outcomes: [
      "A clear picture of the topics and question types that cost you marks",
      "Better pacing and judgement under exam pressure",
      "A revision list built from your own mistakes, not a generic one",
    ],
    facts: [
      { label: "Format", body: "Full-length and sectional tests with instant scoring and topic-wise error analysis." },
      { label: "Best paired with", body: "Foundation to Winning Finish Program, or standalone for revision-stage aspirants." },
    ],
    seoTitle: "UPSC Prelims Mastery Program: Mock Tests and Error Analysis",
    seoDescription:
      "The IAS Winnishers Prelims Mastery Program: timed full-length UPSC Prelims mock tests, topic-wise error analysis, CSAT aptitude practice and a coach review call after every 3 tests.",
    courseDescription:
      "UPSC Prelims preparation through timed mock tests, topic-wise and difficulty-wise error analysis, CSAT practice and regular coach review calls.",
    otherSlug: "interview-guidance",
  },
  {
    slug: "interview-guidance",
    path: "/programs/interview-guidance",
    name: "Interview Guidance Program",
    eyebrow: "Personality Test · Interview",
    slideTitle: "Interview Guidance Program",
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
    openTag: "Now open: join the Interview Guidance Program",
    who: [
      "Aspirants preparing for the UPSC personality test",
      "Aspirants who want to build composure through conversation before facing a panel",
      "Aspirants who want their DAF, background and opinions reviewed in depth",
    ],
    steps: [
      { title: "Go through your DAF", body: "Your coach reviews your DAF question by question, covering your background, education, work, hobbies and home state." },
      { title: "Build confidence steadily", body: "Regular one-to-one conversations help you speak about yourself calmly and clearly." },
      { title: "Form your own views", body: "Current affairs and opinion-building sessions help you reason through issues in a balanced way." },
      { title: "Get personal feedback", body: "Feedback arrives as your preparation progresses, so you keep improving rather than waiting for one final review." },
      { title: "Settle in for the day", body: "In the final stretch, you consolidate what you have built and get ready to walk in composed." },
    ],
    outcomes: [
      "Comfort in talking about your own DAF and background",
      "Balanced, well-reasoned views on the issues that matter",
      "Composure for the day itself",
    ],
    facts: [
      { label: "Format", body: "One-on-one sessions that build genuine confidence first, grounded in your own DAF." },
      { label: "Also includes", body: "Personality-test preparation and steady confidence coaching." },
    ],
    seoTitle: "UPSC Interview Guidance Program: DAF Review and Personality Test Coaching",
    seoDescription:
      "The IAS Winnishers Interview Guidance Program: one-on-one DAF review, confidence-building conversations, opinion-building sessions and personalised feedback for the personality test.",
    courseDescription:
      "UPSC personality test preparation through one-on-one DAF review, confidence-building conversations, current affairs and opinion-building sessions.",
    otherSlug: "prelims-mastery",
  },
];

export function getFeaturedProgram(slug) {
  return featuredPrograms.find((p) => p.slug === slug);
}
