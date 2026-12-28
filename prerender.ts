import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import type { Plugin } from 'vite';
import { guides, organisers } from './shared/guides.js';
import {
  guideSections,
  pageContent,
  renderPage,
  type PageSection,
} from './shared/page-html.js';
import { localPhotoSet, MAIN_PHOTO_SIZES } from './shared/photos.js';
import {
  breadcrumbSchema,
  faqSchema,
  organizationSchema,
} from './shared/schema.js';
import { photography } from './src/design-system/tokens/photography.ts';
import { marketplace } from './src/i18n/locales/en/marketplace.ts';
import { onboarding } from './src/i18n/locales/en/onboarding.ts';
import { planner } from './src/i18n/locales/en/planner.ts';
import { seo } from './src/i18n/locales/en/seo.ts';
import { storefront } from './src/i18n/locales/en/storefront.ts';

type OutputBundle = Parameters<
  Extract<NonNullable<Plugin['writeBundle']>, (...args: never[]) => unknown>
>[1];

interface StaticPage {
  file: string;
  path: string;
  /** Source folder of the page, to load its code together with the HTML. */
  source: string;
  title: string;
  description: string;
  heading: string;
  intro?: string;
  sections?: PageSection[];
  faqs?: { question: string; answer: string }[];
  /** The large photo at the top, fetched before the app starts. */
  photo?: string;
  /** API answers the page asks for first. */
  requests?: string[];
}

const CATEGORIES_REQUEST = '/categories?page=1&page_size=100';
const HOME = { name: 'Home', path: '/' };

const categoryLinks: PageSection = {
  heading: storefront.categoriesTitle,
  links: Object.entries(guides).map(([slug, guide]) => ({
    name: guide.title.replace(/ in India$/, ''),
    path: `/category/${slug}`,
  })),
};

const howItWorks: PageSection = {
  heading: marketplace.aboutHowItWorks,
  ordered: true,
  items: [
    `${marketplace.aboutStepFind}. ${marketplace.aboutStepFindText}`,
    `${marketplace.aboutStepSend}. ${marketplace.aboutStepSendText}`,
    `${marketplace.aboutStepConfirm}. ${marketplace.aboutStepConfirmText}`,
    `${marketplace.aboutStepCelebrate}. ${marketplace.aboutStepCelebrateText}`,
  ],
};

const questions = [
  [marketplace.faqBook, marketplace.faqBookText],
  [marketplace.faqAccount, marketplace.faqAccountText],
  [marketplace.faqPay, marketplace.faqPayText],
  [marketplace.faqDecline, marketplace.faqDeclineText],
  [marketplace.faqCancel, marketplace.faqCancelText],
  [marketplace.faqPackage, marketplace.faqPackageText],
  [marketplace.faqVendor, marketplace.faqVendorText],
].map(([question, answer]) => ({ question, answer }));

const PAGES: StaticPage[] = [
  {
    file: 'index.html',
    path: '/',
    source: 'home',
    title: seo.homeTitle,
    description: seo.homeDescription,
    heading: storefront.homeIntroTitle,
    intro: storefront.homeIntroText,
    sections: [categoryLinks, howItWorks],
    photo: photography.hero.weddingLight,
    requests: [CATEGORIES_REQUEST, '/services?page=1&page_size=48'],
  },
  {
    file: 'event-organisers-in-india.html',
    path: '/event-organisers-in-india',
    source: 'event-organisers',
    title: organisers.title,
    description: organisers.description,
    heading: organisers.title,
    intro: organisers.intro,
    sections: [categoryLinks, ...guideSections(organisers), howItWorks],
    faqs: organisers.faqs,
    requests: [CATEGORIES_REQUEST],
  },
  {
    file: 'shop.html',
    path: '/shop',
    source: 'shop',
    title: seo.shopTitle,
    description: seo.shopDescription,
    heading: storefront.navAllServices,
    intro: seo.shopDescription,
    sections: [categoryLinks],
    requests: [CATEGORIES_REQUEST, '/services?page=1&page_size=100'],
  },
  {
    file: 'packages.html',
    path: '/packages',
    source: 'packages',
    title: seo.packagesTitle,
    description: seo.packagesDescription,
    heading: storefront.packagesTitle,
    intro: storefront.packagesSubtitle,
    sections: [howItWorks],
    requests: ['/packages?page=1&page_size=24'],
  },
  {
    file: 'one-click-booking.html',
    path: '/one-click-booking',
    source: 'one-click-booking',
    title: seo.oneClickTitle,
    description: seo.oneClickDescription,
    heading: planner.title,
    intro: planner.lead,
    sections: [howItWorks],
    requests: [CATEGORIES_REQUEST],
  },
  {
    file: 'become-a-vendor.html',
    path: '/become-a-vendor',
    source: 'become-vendor',
    title: seo.becomeVendorTitle,
    description: seo.becomeVendorDescription,
    heading: onboarding.title,
    intro: onboarding.intro,
    sections: [
      {
        items: [
          `${onboarding.needBusiness}: ${onboarding.needBusinessText}`,
          `${onboarding.needIdentity}: ${onboarding.needIdentityText}`,
          `${onboarding.needDocuments}: ${onboarding.needDocumentsText}`,
        ],
      },
    ],
  },
  {
    file: 'about.html',
    path: '/about',
    source: 'about',
    title: seo.aboutTitle,
    description: seo.aboutDescription,
    heading: marketplace.aboutTitle,
    intro: marketplace.aboutIntro,
    sections: [
      { text: marketplace.aboutIntroVendors },
      howItWorks,
      {
        heading: marketplace.aboutPromiseTitle,
        items: [
          `${marketplace.aboutPromiseChecked}. ${marketplace.aboutPromiseCheckedText}`,
          `${marketplace.aboutPromisePrices}. ${marketplace.aboutPromisePricesText}`,
          `${marketplace.aboutPromisePrivate}. ${marketplace.aboutPromisePrivateText}`,
        ],
      },
    ],
  },
  {
    file: 'faq.html',
    path: '/faq',
    source: 'faq',
    title: seo.faqTitle,
    description: seo.faqDescription,
    heading: marketplace.faqTitle,
    intro: marketplace.faqIntro,
    sections: [{ faqs: questions }],
    faqs: questions,
  },
  {
    file: 'contact.html',
    path: '/contact',
    source: 'contact',
    title: seo.contactTitle,
    description: seo.contactDescription,
    heading: storefront.contactTitle,
    intro: storefront.contactSubtitle,
  },
];

/** Pages filled in per request by api/page.js, which starts from these files. */
const SHELLS = [
  { file: 'app.html' },
  { file: 'app-category.html', source: 'shop' },
  { file: 'app-product.html', source: 'product' },
  { file: 'app-package.html', source: 'package-detail' },
];

/** The files a page's code needs, including shared ones, so none waits for another. */
function pageFiles(bundle: OutputBundle, source: string): string[] {
  const files = new Set<string>();
  const add = (file: string) => {
    const output = bundle[file];
    if (files.has(file) || output?.type !== 'chunk') return;
    files.add(file);
    output.imports.forEach(add);
  };
  const entry = Object.values(bundle).find(
    output =>
      output.type === 'chunk' &&
      output.facadeModuleId?.endsWith(`/src/pages/${source}/index.tsx`),
  );
  if (!entry) throw new Error(`No built file for src/pages/${source}`);
  add(entry.fileName);
  return [...files];
}

/**
 * After a build, writes every fixed public page as its own HTML file with real text, titles
 * and structured data, and the empty app page that all other addresses open.
 */
export function prerenderPages(siteUrl: string): Plugin {
  let outDir = '';
  let apiBase = '';

  return {
    name: 'prerender-pages',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
      apiBase = String(config.env.VITE_API_BASE_URL ?? '').replace(/\/$/, '');
    },
    async writeBundle(_options, bundle) {
      const built = await readFile(path.join(outDir, 'index.html'), 'utf8');
      const origin = siteUrl;

      const withLinks = ({
        source,
        requests = [],
        photo,
      }: Partial<StaticPage>) => {
        const links = [
          ...(photo
            ? [
                `<link rel="preload" as="image" fetchpriority="high" imagesrcset="${localPhotoSet(
                  photo,
                )}" imagesizes="${MAIN_PHOTO_SIZES}" />`,
              ]
            : []),
          ...(apiBase
            ? [
                `<link rel="preconnect" href="${
                  new URL(apiBase).origin
                }" crossorigin />`,
                ...requests.map(
                  request =>
                    `<link rel="preload" as="fetch" crossorigin="anonymous" href="${apiBase}${request.replaceAll(
                      '&',
                      '&amp;',
                    )}" />`,
                ),
              ]
            : []),
          ...(source ? pageFiles(bundle, source) : [])
            .filter(file => !built.includes(file))
            .map(
              file =>
                `<link rel="modulepreload" crossorigin href="/${file}" />`,
            ),
        ];
        return built.replace('</head>', () => `${links.join('')}</head>`);
      };

      const files = [
        ...SHELLS.map(({ file, source }) => ({
          file,
          html: renderPage(withLinks({ source }), {
            origin,
            path: '/',
            title: seo.homeTitle,
            description: seo.homeDescription,
            isHidden: true,
          }),
        })),
        ...PAGES.map(page => ({
          file: page.file,
          html: renderPage(withLinks(page), {
            origin,
            path: page.path,
            title: page.title,
            description: page.description,
            schema: [
              ...organizationSchema(origin),
              ...(page.path === '/'
                ? []
                : [
                    breadcrumbSchema(origin, [
                      HOME,
                      { name: page.heading, path: page.path },
                    ]),
                  ]),
              ...(page.faqs ? [faqSchema(page.faqs)] : []),
            ],
            content: pageContent({
              trail: page.path === '/' ? [] : [HOME],
              heading: page.heading,
              intro: page.intro,
              photo: page.photo,
              sections: page.sections,
            }),
          }),
        })),
      ];
      await Promise.all(
        files.map(({ file, html }) => writeFile(path.join(outDir, file), html)),
      );
    },
  };
}
