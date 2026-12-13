import { posts } from "@/content/blog-posts";
import { DRAFT_PAGES_ENABLED } from "@/lib/featureFlags";

const BASE_URL = "https://iaswinnishers.com";

export default function sitemap() {
  // Update these dates when a page's content meaningfully changes.
  const lastModified = new Date("2026-12-07");

  const staticPages = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" },
    { path: "/programs", priority: 0.9, changeFrequency: "monthly" },
    { path: "/programs/prelims-mastery", priority: 0.8, changeFrequency: "monthly" },
    { path: "/programs/interview-guidance", priority: 0.8, changeFrequency: "monthly" },
    { path: "/resources", priority: 0.8, changeFrequency: "monthly" },
    { path: "/current-affairs", priority: 0.6, changeFrequency: "weekly", draft: true },
    { path: "/quiz", priority: 0.6, changeFrequency: "weekly", draft: true },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" },
    { path: "/career-counselling", priority: 0.7, changeFrequency: "monthly" },
    { path: "/blog", priority: 0.7, changeFrequency: "weekly", draft: true },
    { path: "/contact", priority: 0.6, changeFrequency: "yearly" },
  ]
    .filter((p) => !p.draft || DRAFT_PAGES_ENABLED)
    .map((p) => ({
      url: `${BASE_URL}${p.path}`,
      lastModified,
      priority: p.priority,
      changeFrequency: p.changeFrequency,
    }));

  const blogPages = (DRAFT_PAGES_ENABLED ? posts : []).map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: post.dateModified || post.datePublished ? new Date(post.dateModified || post.datePublished) : lastModified,
    priority: 0.6,
    changeFrequency: "monthly",
  }));

  return [...staticPages, ...blogPages];
}
