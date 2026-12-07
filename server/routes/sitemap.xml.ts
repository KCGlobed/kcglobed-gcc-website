// /sitemap.xml, generated on request (replaces the hand-written public/sitemap.xml).
//
// Fixed pages keep their own lastmod below (update the date when a page's content
// changes). Every published blog post is added from the same API the /blogs list
// uses, with lastmod taken from the post's own updated/published date.
// /programs is not listed: it has no page of its own yet (it redirects to /programs/cpa).
// All addresses are https://gccschool.com (no www).

const SITE = 'https://gccschool.com'

const STATIC_PAGES: { path: string; lastmod: string; priority: string }[] = [
  { path: '/', lastmod: '2026-11-24', priority: '1.00' },
  { path: '/programs/acca', lastmod: '2026-11-19', priority: '0.90' },
  { path: '/programs/cpa', lastmod: '2026-11-19', priority: '0.90' },
  { path: '/programs/ea', lastmod: '2026-11-19', priority: '0.90' },
  { path: '/nfet-exam', lastmod: '2026-11-19', priority: '0.90' },
  { path: '/about-overview', lastmod: '2026-11-19', priority: '0.80' },
  { path: '/campus-life', lastmod: '2026-11-19', priority: '0.80' },
  { path: '/blogs', lastmod: '2026-10-24', priority: '0.80' },
  { path: '/news', lastmod: '2026-04-24', priority: '0.70' },
  { path: '/career', lastmod: '2026-10-24', priority: '0.60' },
  { path: '/partner-with-us', lastmod: '2026-10-24', priority: '0.60' },
  { path: '/campus-ceo/student', lastmod: '2026-10-24', priority: '0.60' },
  { path: '/campus-ceo/faculty', lastmod: '2026-10-24', priority: '0.60' },
  { path: '/terms-conditions', lastmod: '2026-10-24', priority: '0.30' },
  { path: '/privacy-policy', lastmod: '2026-10-24', priority: '0.30' },
  { path: '/refund-policy', lastmod: '2026-10-24', priority: '0.30' },
]

interface BlogEntry {
  slug: string
  lastmod?: string
}

const toDate = (value: unknown): string | undefined => {
  if (!value) return undefined
  const d = new Date(String(value))
  return Number.isNaN(d.getTime()) ? undefined : d.toISOString().slice(0, 10)
}

const escapeXml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;')

async function fetchPublishedPosts(apiBase: string): Promise<BlogEntry[]> {
  const posts: BlogEntry[] = []
  const seen = new Set<string>()
  let page = 1
  let totalPages = 1
  do {
    const res: any = await $fetch(`${apiBase}/api/blog/websiteblogs_list`, {
      query: { page, pageSize: 100, ordering: '-createdAt' },
      timeout: 10000,
    })
    const rows: any[] = Array.isArray(res?.data) ? res.data : []
    for (const row of rows) {
      if (!row?.slug || seen.has(row.slug)) continue
      if (row.blogStatus && row.blogStatus !== 'published') continue
      seen.add(row.slug)
      posts.push({ slug: row.slug, lastmod: toDate(row.updated_at) || toDate(row.published_at) })
    }
    totalPages = Number(res?.pagination?.total_pages) || 1
    page++
  } while (page <= totalPages && page <= 50)
  return posts
}

export default defineEventHandler(async (event) => {
  const { public: { apiBase } } = useRuntimeConfig(event)

  let posts: BlogEntry[] = []
  try {
    if (apiBase) posts = await fetchPublishedPosts(apiBase)
  } catch (err) {
    // Still serve the fixed pages if the blog API is unreachable
    console.error('[sitemap] blog list fetch failed:', err)
  }

  // /blogs changes whenever a post is published or edited
  const latestPost = posts.reduce<string | undefined>(
    (max, p) => (p.lastmod && (!max || p.lastmod > max) ? p.lastmod : max),
    undefined,
  )

  const urls: string[] = STATIC_PAGES.map(({ path, lastmod, priority }) => {
    const mod = path === '/blogs' && latestPost && latestPost > lastmod ? latestPost : lastmod
    return `<url>\n<loc>${SITE}${path}</loc>\n<lastmod>${mod}</lastmod>\n<priority>${priority}</priority>\n</url>`
  })

  for (const post of posts) {
    urls.push(
      `<url>\n<loc>${SITE}/blogs/${escapeXml(encodeURIComponent(post.slug))}</loc>\n` +
        (post.lastmod ? `<lastmod>${post.lastmod}</lastmod>\n` : '') +
        `<priority>0.70</priority>\n</url>`,
    )
  }

  setResponseHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  setResponseHeader(event, 'Cache-Control', 'public, max-age=3600')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
${urls.join('\n')}
</urlset>
`
})
