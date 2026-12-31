/**
 * Single source of truth for per-route SEO metadata.
 *
 * This module is deliberately free of browser and Node APIs, and imports no
 * assets — so it can be consumed both by the client (`usePageMeta`) at runtime
 * and by the build-time prerenderer in `vite.config.ts`, which bakes the same
 * tags into a static HTML file per route. Keeping one definition here stops the
 * two from drifting apart.
 */

export const SITE_NAME = 'Dad & His Lads'
export const SITE_URL = 'https://dadandhislads.com'
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og.png`
export const OG_IMAGE_ALT = 'Dad & His Lads — a tiny app studio with a big family'
export const OG_LOCALE = 'en_US'
export const OG_LOCALE_ES = 'es_US'

export interface RouteMeta {
  /** Full <title>. */
  title: string
  description: string
  /** Path (e.g. "/apps") used to build the canonical + og:url. */
  path: string
  /** Discourage indexing (used for the 404 route). */
  noindex?: boolean
  /** Page language, when it isn't English. */
  lang?: 'es'
  image?: string
}

/**
 * Meta for every real route, keyed for easy reuse. The `notFound` entry is not
 * prerendered as a discoverable URL — it only feeds the client hook on the 404
 * route — so it lives here for completeness but is excluded from the prerender
 * list below.
 */
export const routeMeta = {
  home: {
    title: 'Dad & His Lads — Apps built by a dad, alongside his lads',
    description:
      'A tiny app studio with a big family. We build business tools, ADHD & focus helpers, health trackers, and family games — plus affordable website building.',
    path: '/',
  },
  apps: {
    title: 'Apps & services — Dad & His Lads',
    description:
      'Everything Dad & His Lads builds and offers — business tools, ADHD & focus helpers, and family apps, plus affordable website building.',
    path: '/apps',
  },
  about: {
    title: 'Our story — Dad & His Lads',
    description:
      'A dad, his lads, and a workshop full of ideas. How Dad & His Lads builds apps with heart — business tools, ADHD helpers, health trackers, and family games.',
    path: '/about',
  },
  contact: {
    title: 'Say hello — Dad & His Lads',
    description:
      'Got an idea, a question, or a website to build? Get in touch with Dad & His Lads — we read every message.',
    path: '/contact',
  },
  wifeLoveNotesPrivacy: {
    title: 'Privacy Policy — WifeLoveNotes',
    description:
      "WifeLoveNotes' privacy policy: it collects no data, makes no network calls, and stores everything only on your device.",
    path: '/wifelovenotes/privacy',
  },
  wifeLoveNotesSupport: {
    title: 'Support — WifeLoveNotes',
    description:
      'Need help with WifeLoveNotes? Find answers to common questions or get in touch directly.',
    path: '/wifelovenotes/support',
  },
  slipstreamPrivacy: {
    title: 'Privacy Policy — Slipstream GP',
    description:
      "Slipstream GP's privacy policy: it collects no data, has no servers of its own, and keeps your progress only on your device.",
    path: '/slipstreamgp/privacy',
  },
  slipstreamSupport: {
    title: 'Support — Slipstream GP',
    description:
      'Need help with Slipstream GP? Find answers about controls, assists, challenges and Game Center, or get in touch directly.',
    path: '/slipstreamgp/support',
  },
  coParentTabPrivacy: {
    title: 'Privacy Policy — CoParent Tab',
    description:
      "CoParent Tab's privacy policy: no account, no ads, no tracking, and your records stay on your iPhone unless you send them.",
    path: '/coparenttab/privacy',
  },
  coParentTabSupport: {
    title: 'Support — CoParent Tab',
    description:
      'Need help with CoParent Tab? Find answers about splits, currencies, requests, backups and the subscription, or get in touch directly.',
    path: '/coparenttab/support',
  },
  coParentTabPrivacyEs: {
    title: 'Política de privacidad — CoParent Tab',
    description:
      'CoParent Tab guarda tus registros en tu iPhone. No hay cuentas, anuncios ni seguimiento, y nunca recibimos los datos que ingresas.',
    path: '/coparenttab/es/privacy',
    lang: 'es',
  },
  coParentTabSupportEs: {
    title: 'Ayuda — CoParent Tab',
    description:
      'CoParent Tab te ayuda a llevar la cuenta de lo que tú y la otra persona gastan en sus hijos.',
    path: '/coparenttab/es/support',
    lang: 'es',
  },
  notFound: {
    title: 'Page not found — Dad & His Lads',
    description: 'That page wandered off. Head back home to explore the apps.',
    path: '/404',
    noindex: true,
  },
} satisfies Record<string, RouteMeta>

/** Routes the build should emit as their own static, indexable HTML files. */
export const prerenderRoutes: RouteMeta[] = [
  routeMeta.home,
  routeMeta.apps,
  routeMeta.about,
  routeMeta.contact,
  routeMeta.wifeLoveNotesPrivacy,
  routeMeta.wifeLoveNotesSupport,
  routeMeta.slipstreamPrivacy,
  routeMeta.slipstreamSupport,
  routeMeta.coParentTabPrivacy,
  routeMeta.coParentTabSupport,
  routeMeta.coParentTabPrivacyEs,
  routeMeta.coParentTabSupportEs,
]

/**
 * Site-wide structured data (Organization + WebSite). Baked into the base
 * template so it appears on every prerendered page.
 */
export function siteStructuredData(): object[] {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/apple-touch-icon.png`,
      image: DEFAULT_OG_IMAGE,
      description:
        'A tiny app studio with a big family, building business tools, ADHD & focus helpers, health trackers, and family games.',
      sameAs: [
        'https://gettradereadyapp.com',
        'https://getfocusquest.com',
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    },
  ]
}
