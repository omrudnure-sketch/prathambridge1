import { COURSES } from './courses'
import { PLACEMENTS_CONTENT } from './placements'
import { SITE_CONTENT } from './siteContent'

export function normalizeSiteUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return ''
  const trimmed = rawUrl.trim().replace(/\/+$/, '')
  if (!trimmed || trimmed.includes('yourdomain.com')) return ''
  return trimmed
}

export function getConfiguredSiteUrl(overrideSiteUrl) {
  if (overrideSiteUrl !== undefined) {
    return normalizeSiteUrl(overrideSiteUrl)
  }
  const viteUrl = typeof import.meta !== 'undefined' ? import.meta.env?.VITE_SITE_URL : ''
  const procUrl = typeof process !== 'undefined' ? process.env?.VITE_SITE_URL : ''
  return normalizeSiteUrl(viteUrl || procUrl || '')
}

export function buildMetaDescription(primaryText, maxLen = 158) {
  const cleaned = (primaryText || '').replace(/\s+/g, ' ').trim()
  if (cleaned.length <= maxLen) return cleaned
  const sliced = cleaned.slice(0, maxLen - 1)
  const lastSpace = sliced.lastIndexOf(' ')
  return `${lastSpace > 90 ? sliced.slice(0, lastSpace) : sliced}…`
}

function buildAbsoluteUrl(siteUrl, path) {
  if (!siteUrl) return null
  const normalizedPath = path === '/' ? '/' : path.startsWith('/') ? path : `/${path}`
  return `${siteUrl}${normalizedPath}`
}

export function buildOrganizationSchema(siteUrl) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: SITE_CONTENT.brand.name,
    description:
      'Educational technology platform bridging college students and the technology industry through practical engineering programs in AI & ML, AI Agents, Software Development, Data Science, and Robotics.',
  }
  if (siteUrl) {
    schema['@id'] = `${siteUrl}/#organization`
    schema.url = `${siteUrl}/`
    schema.logo = `${siteUrl}/logo/prathambridge-mark.svg`
  }
  if (SITE_CONTENT.contact.email) {
    schema.email = SITE_CONTENT.contact.email
  }
  if (SITE_CONTENT.contact.phone) {
    schema.telephone = SITE_CONTENT.contact.phone
  }
  return schema
}

export function buildWebsiteSchema(siteUrl) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_CONTENT.brand.name,
    description:
      'Industry-focused engineering learning tracks, hands-on projects, and career preparation for college students.',
  }
  if (siteUrl) {
    schema['@id'] = `${siteUrl}/#website`
    schema.url = `${siteUrl}/`
    schema.publisher = { '@id': `${siteUrl}/#organization` }
  }
  return schema
}

export function buildBreadcrumbSchema(items, siteUrl) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => {
      const entry = {
        '@type': 'ListItem',
        position: idx + 1,
        name: item.name,
      }
      const absUrl = buildAbsoluteUrl(siteUrl, item.path)
      if (absUrl) {
        entry.item = absUrl
      }
      return entry
    }),
  }
}

export function buildFaqSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

export function buildCourseSchema(course, siteUrl) {
  const provider = {
    '@type': 'EducationalOrganization',
    name: SITE_CONTENT.brand.name,
  }
  if (siteUrl) {
    provider.url = `${siteUrl}/`
  }

  const courseUrl = buildAbsoluteUrl(siteUrl, `/courses/${course.slug}`)
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.title,
    description: course.overview,
    provider,
    educationalLevel: 'College students & fresh graduates',
    teaches: course.skillsGained,
  }

  if (courseUrl) {
    schema.url = courseUrl
  }

  return schema
}

export function buildCoursesCollectionSchemas(siteUrl) {
  const listItems = COURSES.map((course, idx) => {
    const itemUrl = buildAbsoluteUrl(siteUrl, `/courses/${course.slug}`)
    return {
      '@type': 'ListItem',
      position: idx + 1,
      name: course.title,
      ...(itemUrl ? { url: itemUrl } : {}),
    }
  })

  return [
    buildBreadcrumbSchema(
      [
        { name: 'Home', path: '/' },
        { name: 'Courses', path: '/courses' },
      ],
      siteUrl
    ),
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'PrathamBridge Courses & Technical Programs',
      description:
        'Explore 22 industry-aligned technical programs across FullStack Development, Frontend, Mobile, Basic CS, AI, Data Science, DevOps, Security, and UI/UX.',
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: COURSES.length,
        itemListElement: listItems,
      },
    },
  ]
}

export function buildHomeSchemas(siteUrl) {
  return [
    buildOrganizationSchema(siteUrl),
    buildWebsiteSchema(siteUrl),
    buildFaqSchema(PLACEMENTS_CONTENT.faqs),
  ]
}

export function resolvePageSeo(
  { title, exactTitle, description, path = '/', noindex = false, ogType = 'website', schemas = [] },
  overrideSiteUrl
) {
  const siteUrl = getConfiguredSiteUrl(overrideSiteUrl)
  const resolvedTitle =
    exactTitle ||
    (title
      ? `${title} | ${SITE_CONTENT.brand.name}`
      : `${SITE_CONTENT.brand.name} | Industry-Ready Engineering Skills for College Students`)

  const cleanDescription = buildMetaDescription(description)
  const canonicalUrl = noindex ? null : buildAbsoluteUrl(siteUrl, path)
  const shareImagePath = '/images/hero-student.jpg'
  const ogImage = siteUrl ? `${siteUrl}${shareImagePath}` : shareImagePath

  return {
    title: resolvedTitle,
    description: cleanDescription,
    robots: noindex ? 'noindex, nofollow' : 'index, follow',
    canonicalUrl,
    ogType,
    ogSiteName: SITE_CONTENT.brand.name,
    ogLocale: 'en_US',
    ogImage,
    ogImageAlt: 'College engineering student preparing for industry careers with PrathamBridge',
    ogUrl: canonicalUrl,
    twitterCard: 'summary_large_image',
    schemas: noindex ? [] : schemas,
  }
}

export const STATIC_INDEXABLE_ROUTES = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/courses', priority: '0.9', changefreq: 'weekly' },
  { path: '/about', priority: '0.8', changefreq: 'monthly' },
  { path: '/placements', priority: '0.8', changefreq: 'monthly' },
  { path: '/contact', priority: '0.8', changefreq: 'monthly' },
  { path: '/privacy-policy', priority: '0.4', changefreq: 'yearly' },
]

export const ALL_INDEXABLE_ROUTES = [
  ...STATIC_INDEXABLE_ROUTES,
  ...COURSES.map((course) => ({
    path: `/courses/${course.slug}`,
    priority: '0.7',
    changefreq: 'monthly',
  })),
]
