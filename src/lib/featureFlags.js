// Draft pages (Quiz, Daily Current Affairs) are built but hidden on the live site.
// They only appear when NEXT_PUBLIC_SHOW_DRAFT_PAGES=true is set, for example in
// your local .env.local. Leave it unset on Vercel production and the pages return
// 404, disappear from the menu and footer, and are left out of the sitemap.
export const DRAFT_PAGES_ENABLED = process.env.NEXT_PUBLIC_SHOW_DRAFT_PAGES === "true";
