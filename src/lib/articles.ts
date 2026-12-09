/**
 * Journal (blog) registry. Empty for now. To publish an article:
 *  1. add an entry here,
 *  2. create src/app/journal/<slug>/page.tsx (export metadata with title/description/canonical),
 *  3. the article appears on /journal/ and in sitemap.xml automatically.
 */
export type Article = { slug: string; title: string; excerpt: string; date: string /* YYYY-MM-DD */ };

export const ARTICLES: Article[] = [];
