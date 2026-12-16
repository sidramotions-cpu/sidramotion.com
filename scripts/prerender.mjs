import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const publicDir = path.join(rootDir, 'public');

const SITE_URL = 'https://sidramotion.com';

const ORG_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'ProfessionalService', 'SoftwareCompany'],
  name: 'Sidra Motion',
  alternateName: ['Sidra Motion Software & Studio', 'Sidra Motion Lucknow'],
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}/images/hero-studio-bg.jpg`,
  description:
    'Video editing agency, 4K commercial video production studio, custom business software, ERP/POS systems, and web development studio based in Lucknow, Uttar Pradesh.',
  telephone: '+916306348371',
  email: ['contact@sidramotion.com', 'sidramotion@gmail.com'],
  priceRange: '₹₹',
  hasMap: 'https://maps.app.goo.gl/yTuzzx5fpoWpnUQB8',
  maps: 'https://www.google.com/maps?cid=16857228067682050111',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Lucknow',
    addressRegion: 'Uttar Pradesh',
    addressCountry: 'IN',
  },
  founder: {
    '@type': 'Person',
    name: 'Anwar Haider',
    jobTitle: 'Owner & Lead Technologist',
  },
  sameAs: [
    'https://maps.app.goo.gl/yTuzzx5fpoWpnUQB8',
    'https://www.google.com/maps?cid=16857228067682050111',
    'https://linkedin.com/company/sidramotion',
    'https://instagram.com/sidramotion',
    'https://youtube.com/@sidramotion',
    'https://x.com/sidramotion',
    'https://facebook.com/sidramotion',
  ],
  areaServed: [
    { '@type': 'City', name: 'Lucknow' },
    { '@type': 'State', name: 'Uttar Pradesh' },
    { '@type': 'Country', name: 'India' },
  ],
};

const VIDEO_SERVICE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Video Editing & Commercial Video Production in Lucknow',
  provider: { '@type': 'LocalBusiness', name: 'Sidra Motion', url: SITE_URL },
  areaServed: { '@type': 'City', name: 'Lucknow' },
  serviceType: [
    'Instagram Reels & Shorts Editing',
    'YouTube Long-Form & Podcast Editing',
    'DaVinci Resolve Color Grading',
    'Commercial Brand Video Production',
    'Motion Graphics & Title Design',
  ],
};

const SHOWREEL_VIDEO_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  name: 'Sidra Motion Studio Showreel (Lucknow)',
  description:
    'Showreel featuring commercial video editing, color grading, and post-production by Sidra Motion in Lucknow.',
  thumbnailUrl: `${SITE_URL}/images/hero-studio-bg.jpg`,
  contentUrl: `${SITE_URL}/videos/video-02-showreel.mp4`,
  uploadDate: '2026-12-16',
  publisher: { '@type': 'Organization', name: 'Sidra Motion', url: SITE_URL },
};

function escapeHtmlAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Parse SEO_PAGES cleanly by reading src/data/seoPages.ts? Instead, import via SSR bundle or read from ts via ssr!
// Better: let entry-server export SEO_PAGES too, OR load from dist-ssr!
// Let's keep SEO metadata map synced cleanly right from src/data/seoPages.ts via a small helper or entry-server export!
async function main() {
  const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
  const entryServerPath = pathToFileURL(path.join(ssrDir, 'entry-server.js')).href;
  const { render } = await import(entryServerPath);

  // Extract SEO_PAGES from src/data/seoPages.ts by compiling or reading? Let's export SEO_PAGES from entry-server.tsx!
  // Wait: let's check if entry-server exports SEO_PAGES; if not, fallback safely.
  const mod = await import(entryServerPath);
  const pages = mod.SEO_PAGES;

  if (!Array.isArray(pages) || pages.length === 0) {
    throw new Error('SEO_PAGES not exported from entry-server.tsx');
  }

  for (const page of pages) {
    const canonical = `${SITE_URL}${page.slug === '/' ? '/' : page.slug}`;
    const appHtml = render(page.slug);

    const jsonLdBlocks = [
      `<script type="application/ld+json">${JSON.stringify(ORG_JSON_LD)}</script>`,
    ];

    if (page.noindex) {
      jsonLdBlocks.unshift(`<meta name="robots" content="noindex, follow" />`);
    }

    if (page.slug === '/' || page.slug === '/video-editing-agency-lucknow' || page.slug === '/video-production-lucknow') {
      jsonLdBlocks.push(`<script type="application/ld+json">${JSON.stringify(VIDEO_SERVICE_SCHEMA)}</script>`);
      jsonLdBlocks.push(`<script type="application/ld+json">${JSON.stringify(SHOWREEL_VIDEO_SCHEMA)}</script>`);
    }

    if (page.slug === '/') {
      jsonLdBlocks.push(
        `<script type="application/ld+json">${JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'What video editing and production services does Sidra Motion offer in Lucknow?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Sidra Motion edits Instagram Reels, YouTube Shorts, long-form YouTube videos, multi-cam podcasts, commercial brand films, and DaVinci Resolve color grading from Lucknow and remotely.',
              },
            },
            {
              '@type': 'Question',
              name: 'How do I share footage and get a video editing quote?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Send a Google Drive or WeTransfer link along with your target length and format to WhatsApp +91 6306348371 for a custom quote.',
              },
            },
            {
              '@type': 'Question',
              name: 'Does Sidra Motion also build custom software and business websites?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Alongside our video editing studio, our software team builds custom ERP, ClinicMate OPD, POS billing, and React business websites in Lucknow.',
              },
            },
          ],
        })}</script>`
      );
    }

    if (page.faqs && page.faqs.length > 0) {
      jsonLdBlocks.push(
        `<script type="application/ld+json">${JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: page.faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        })}</script>`
      );
    } else if (page.slug === '/digital-marketing') {
      jsonLdBlocks.push(
        `<script type="application/ld+json">${JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'What does Sidra Motion offer for Digital Marketing Complete Service?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Full-funnel digital marketing and 12-phase SEO execution with direct WhatsApp inquiry on every service. Complete Digital Marketing & SEO Services by Sidra Motion: On-Page, Off-Page, Technical & Local SEO, Google Ads, Social Media, Content, WhatsApp & Video Marketing.',
              },
            },
            {
              '@type': 'Question',
              name: 'Does Sidra Motion provide Digital Marketing Complete Service in Lucknow and outside India?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Sidra Motion is based in Lucknow, Uttar Pradesh and serves businesses across Lucknow, Uttar Pradesh, India, as well as international clients in the US, UK, Canada, Europe, and the Middle East.',
              },
            },
            {
              '@type': 'Question',
              name: 'How can I request a demo or quote for Digital Marketing Complete Service?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'You can contact Sidra Motion directly on WhatsApp or phone at +91 6306348371, email contact@sidramotion.com, or visit https://sidramotion.com/digital-marketing to schedule a live demo and consultation.',
              },
            },
          ],
        })}</script>`
      );
    }

    if (page.slug !== '/') {
      jsonLdBlocks.push(
        `<script type="application/ld+json">${JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: page.h1, item: canonical },
          ],
        })}</script>`
      );
    }

    let html = template
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtmlText(page.title)}</title>`)
      .replace(
        /<meta name="description" content="[^"]*"\s*\/>/,
        `<meta name="description" content="${escapeHtmlAttr(page.description)}" />`
      )
      .replace(
        /<link rel="canonical" href="[^"]*"\s*\/>/,
        `<link rel="canonical" href="${escapeHtmlAttr(canonical)}" />`
      )
      .replace(
        /<meta property="og:url" content="[^"]*"\s*\/>/,
        `<meta property="og:url" content="${escapeHtmlAttr(canonical)}" />`
      )
      .replace(
        /<meta property="og:title" content="[^"]*"\s*\/>/,
        `<meta property="og:title" content="${escapeHtmlAttr(page.title)}" />`
      )
      .replace(
        /<meta property="og:description" content="[^"]*"\s*\/>/,
        `<meta property="og:description" content="${escapeHtmlAttr(page.description)}" />`
      )
      .replace(
        /<meta name="twitter:url" content="[^"]*"\s*\/>/,
        `<meta name="twitter:url" content="${escapeHtmlAttr(canonical)}" />`
      )
      .replace(
        /<meta name="twitter:title" content="[^"]*"\s*\/>/,
        `<meta name="twitter:title" content="${escapeHtmlAttr(page.title)}" />`
      )
      .replace(
        /<meta name="twitter:description" content="[^"]*"\s*\/>/,
        `<meta name="twitter:description" content="${escapeHtmlAttr(page.description)}" />`
      )
      .replace('<!--app-head-->', jsonLdBlocks.join('\n    '))
      .replace('<!--app-html-->', appHtml);

    if (page.slug === '/') {
      fs.writeFileSync(path.join(distDir, 'index.html'), html, 'utf-8');
    } else {
      const routeDir = path.join(distDir, page.slug.replace(/^\//, ''));
      fs.mkdirSync(routeDir, { recursive: true });
      fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf-8');
    }
  }

  // Generate genuine 404.html for Firebase Hosting (returns HTTP 404 for unknown URLs!)
  const notFoundHtml = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>404 Page Not Found | Sidra Motion</title>`)
    .replace(
      /<meta name="description" content="[^"]*"\s*\/>/,
      `<meta name="description" content="The requested page could not be found on Sidra Motion." />`
    )
    .replace('<!--app-head-->', `<meta name="robots" content="noindex, nofollow" />`)
    .replace('<!--app-html-->', render('/__not_found_404__'));
  fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf-8');

  // Generate sitemap.xml cleanly from indexable SEO_PAGES (exclude noindex pages)
  const today = '2026-12-16';
  const urlEntries = pages
    .filter((p) => !p.noindex)
    .map((p) => {
      const loc = `${SITE_URL}${p.slug === '/' ? '/' : p.slug}`;
      const imageBlock =
        p.slug === '/'
          ? `\n    <image:image>\n      <image:loc>${SITE_URL}/logo.png</image:loc>\n      <image:title>Sidra Motion Logo</image:title>\n    </image:image>`
          : '';
      return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${p.changefreq}</changefreq>\n    <priority>${p.priority}</priority>${imageBlock}\n  </url>`;
    })
    .join('\n');

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urlEntries}\n</urlset>\n`;
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf-8');

  // Clean up temporary dist-ssr folder
  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log(`Pre-rendered ${pages.length} SEO routes + 404.html + sitemap.xml cleanly.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
