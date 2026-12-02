import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const ROOT_DIR = process.cwd()
const DIST_DIR = path.join(ROOT_DIR, 'dist')
const SSR_DIR = path.join(ROOT_DIR, 'dist-ssr')

function escapeHtmlAttr(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function escapeHtmlText(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function readConfiguredSiteUrl() {
  if (process.env.VITE_SITE_URL) {
    return process.env.VITE_SITE_URL.trim().replace(/\/+$/, '')
  }

  const envFiles = ['.env.production.local', '.env.production', '.env.local', '.env']
  for (const filename of envFiles) {
    const fullPath = path.join(ROOT_DIR, filename)
    if (!fs.existsSync(fullPath)) continue
    const content = fs.readFileSync(fullPath, 'utf8')
    const match = content.match(/^VITE_SITE_URL=(.*)$/m)
    if (match && match[1]) {
      const cleaned = match[1].trim().replace(/^["']|["']$/g, '').replace(/\/+$/, '')
      if (cleaned && !cleaned.includes('yourdomain.com')) {
        return cleaned
      }
    }
  }
  return ''
}

function replaceMetaByAttr(html, attrName, attrValue, content) {
  const regex = new RegExp(
    `<meta\\s+${attrName}=["']${attrValue}["'][^>]*content=["'][^"']*["'][^>]*\\/?>|<meta[^>]*content=["'][^"']*["'][^>]*${attrName}=["']${attrValue}["'][^>]*\\/?>`,
    'is'
  )
  const tag = `<meta ${attrName}="${attrValue}" content="${escapeHtmlAttr(content)}" />`
  if (regex.test(html)) {
    return html.replace(regex, tag)
  }
  return html.replace('</head>', `  ${tag}\n  </head>`)
}

function injectRouteMeta(templateHtml, seo) {
  let out = templateHtml

  if (seo.title) {
    out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtmlText(seo.title)}</title>`)
  }
  if (seo.description) {
    out = replaceMetaByAttr(out, 'name', 'description', seo.description)
    out = replaceMetaByAttr(out, 'property', 'og:description', seo.description)
    out = replaceMetaByAttr(out, 'name', 'twitter:description', seo.description)
  }
  if (seo.robots) {
    out = replaceMetaByAttr(out, 'name', 'robots', seo.robots)
  }
  if (seo.title) {
    out = replaceMetaByAttr(out, 'property', 'og:title', seo.title)
    out = replaceMetaByAttr(out, 'name', 'twitter:title', seo.title)
  }
  if (seo.ogType) {
    out = replaceMetaByAttr(out, 'property', 'og:type', seo.ogType)
  }
  if (seo.ogImage) {
    out = replaceMetaByAttr(out, 'property', 'og:image', seo.ogImage)
    out = replaceMetaByAttr(out, 'name', 'twitter:image', seo.ogImage)
  }

  const headExtras = []
  if (seo.canonicalUrl) {
    headExtras.push(`<link rel="canonical" href="${escapeHtmlAttr(seo.canonicalUrl)}" />`)
  }
  if (seo.ogUrl) {
    headExtras.push(`<meta property="og:url" content="${escapeHtmlAttr(seo.ogUrl)}" />`)
  }
  if (Array.isArray(seo.schemas)) {
    for (const schemaObj of seo.schemas) {
      const safeJson = JSON.stringify(schemaObj).replace(/</g, '\\u003c')
      headExtras.push(`<script type="application/ld+json" data-pb-schema="true">${safeJson}</script>`)
    }
  }

  out = out.replace('<!--ssr-head-->', headExtras.join('\n    '))
  return out
}

function buildSitemapXml(routes, siteUrl) {
  const origin = siteUrl || 'https://YOUR_PRODUCTION_DOMAIN.example'
  const lastmod = new Date().toISOString().split('T')[0]
  const notice = siteUrl
    ? ''
    : '  <!-- PENDING CLIENT DOMAIN: Set VITE_SITE_URL in .env and rebuild before Search Console submission -->\n'

  const entries = routes
    .map((route) => {
      const loc = `${origin}${route.path === '/' ? '/' : route.path}`
      return [
        '  <url>',
        `    <loc>${escapeHtmlText(loc)}</loc>`,
        `    <lastmod>${lastmod}</lastmod>`,
        `    <changefreq>${route.changefreq || 'monthly'}</changefreq>`,
        `    <priority>${route.priority || '0.7'}</priority>`,
        '  </url>',
      ].join('\n')
    })
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${notice}${entries}\n</urlset>\n`
}

function buildRobotsTxt(siteUrl) {
  const lines = [
    '# Standard search crawlers allowed across all public HTML and media assets',
    'User-agent: Googlebot',
    'Allow: /',
    '',
    'User-agent: Bingbot',
    'Allow: /',
    '',
    '# AI Search & Citation Assistants (allowed so students find verified curriculum information)',
    'User-agent: OAI-SearchBot',
    'Allow: /',
    '',
    'User-agent: PerplexityBot',
    'Allow: /',
    '',
    '# Bulk AI Model-Training Scrapers (restricted to protect original course material)',
    'User-agent: GPTBot',
    'Disallow: /',
    '',
    'User-agent: ClaudeBot',
    'Disallow: /',
    '',
    'User-agent: Google-Extended',
    'Disallow: /',
    '',
    'User-agent: CCBot',
    'Disallow: /',
    '',
    'User-agent: *',
    'Allow: /',
    'Disallow: /assets/*.map',
    '',
  ]

  if (siteUrl) {
    lines.push(`Sitemap: ${siteUrl}/sitemap.xml`)
  } else {
    lines.push('# Pending client domain: set VITE_SITE_URL and rebuild to emit absolute Sitemap URL')
  }

  return `${lines.join('\n')}\n`
}

async function main() {
  const siteUrl = readConfiguredSiteUrl()
  const templatePath = path.join(DIST_DIR, 'index.html')
  if (!fs.existsSync(templatePath)) {
    throw new Error('dist/index.html not found. Run vite build first.')
  }

  const templateHtml = fs.readFileSync(templatePath, 'utf8')
  const serverEntryUrl = pathToFileURL(path.join(SSR_DIR, 'entry-server.js')).href
  const { renderRoute, getPrerenderRoutes, ALL_INDEXABLE_ROUTES } = await import(serverEntryUrl)

  const routesToRender = getPrerenderRoutes()
  let renderedCount = 0

  for (const routePath of routesToRender) {
    const { html: appHtml, seo } = renderRoute(routePath, { siteUrl })
    if (!seo) {
      throw new Error(`Missing SEO metadata during SSR for route: ${routePath}`)
    }

    let finalHtml = injectRouteMeta(templateHtml, seo)
    finalHtml = finalHtml.replace('<!--ssr-outlet-->', appHtml)

    let outFile
    if (routePath === '/') {
      outFile = path.join(DIST_DIR, 'index.html')
    } else if (routePath === '/404') {
      outFile = path.join(DIST_DIR, '404.html')
    } else {
      const cleanSegment = routePath.replace(/^\/+/, '')
      outFile = path.join(DIST_DIR, cleanSegment, 'index.html')
    }

    fs.mkdirSync(path.dirname(outFile), { recursive: true })
    fs.writeFileSync(outFile, finalHtml, 'utf8')
    renderedCount += 1
  }

  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), buildSitemapXml(ALL_INDEXABLE_ROUTES, siteUrl), 'utf8')
  fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), buildRobotsTxt(siteUrl), 'utf8')

  if (fs.existsSync(SSR_DIR)) {
    fs.rmSync(SSR_DIR, { recursive: true, force: true })
  }

  console.log(
    `[prerender] Rendered ${renderedCount} static HTML routes into dist/` +
      (siteUrl ? ` (origin: ${siteUrl})` : ' (VITE_SITE_URL unset: canonical omitted, sitemap in pre-launch mode)')
  )
}

main().catch((err) => {
  console.error('[prerender] Failed:', err)
  process.exit(1)
})

