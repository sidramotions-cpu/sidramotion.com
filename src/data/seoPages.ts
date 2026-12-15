export type SeoPageKind =
  | 'home'
  | 'digital-marketing'
  | 'hajj-umrah'
  | 'posters'
  | 'video-drm'
  | 'lucknow-service';

export interface SeoPageConfig {
  slug: string;
  title: string;
  description: string;
  h1: string;
  eyebrow: string;
  intro: string;
  kind: SeoPageKind;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
  startingPrice?: string;
  deliveryTime?: string;
  highlights?: string[];
  useCases?: string[];
  faqs?: Array<{ q: string; a: string }>;
  ctaTab?: 'demos' | 'solutions' | 'creative' | 'web' | 'software' | 'hajj' | 'clinic' | 'digital-marketing';
  footerLabel: string;
}

export const SEO_PAGES: SeoPageConfig[] = [
  {
    slug: '/',
    title: 'Sidra Motion | Software, Website, Video & Digital Marketing Agency in Lucknow',
    description:
      'Sidra Motion (Lucknow, India) builds high-converting websites, custom ERP & POS software, 4K commercial videos, and complete Digital Marketing & SEO services. WhatsApp +91 6306348371.',
    h1: 'We Turn Ideas Into Digital Experiences.',
    eyebrow: 'PREMIER SOFTWARE COMPANY & VIDEO STUDIO IN LUCKNOW',
    intro:
      'Sidra Motion builds enterprise-grade software, high-conversion websites, and cinematic commercial video productions for ambitious businesses across Lucknow and globally.',
    kind: 'home',
    changefreq: 'daily',
    priority: '1.0',
    footerLabel: 'Home',
  },
  {
    slug: '/digital-marketing',
    title: 'Digital Marketing Complete Service & SEO Checklist | Sidra Motion Lucknow',
    description:
      'Complete Digital Marketing & SEO Services by Sidra Motion: On-Page, Off-Page, Technical & Local SEO, Google Ads, Social Media, Content, WhatsApp & Video Marketing.',
    h1: 'Digital Marketing Complete Service',
    eyebrow: 'DIGITAL MARKETING – COMPLETE SERVICE & SEO',
    intro:
      'Every digital marketing discipline and our complete 12-phase SEO work checklist in one place. Browse 76 services across 12 categories and 160 SEO deliverables with direct WhatsApp execution.',
    kind: 'digital-marketing',
    changefreq: 'weekly',
    priority: '0.9',
    footerLabel: 'Digital Marketing Complete Service',
  },
  {
    slug: '/website-development-company-lucknow',
    title: 'Website Development Company in Lucknow | Sidra Motion',
    description:
      'Top Website Development Company in Lucknow, India. Fast React, Next.js & business websites starting ₹4,999–₹14,999 with 48-hour launch & local SEO. WhatsApp +91 6306348371.',
    h1: 'Website Development Company in Lucknow',
    eyebrow: 'SIDRA MOTION • SERVING LUCKNOW, UTTAR PRADESH & GLOBAL',
    intro:
      'High-speed, mobile-first React & Next.js websites engineered in Lucknow with Core Web Vitals optimization, WhatsApp lead routing, and technical local SEO.',
    kind: 'lucknow-service',
    changefreq: 'weekly',
    priority: '0.9',
    startingPrice: '₹4,999 – ₹24,999',
    deliveryTime: '48 Hours – 5 Days',
    highlights: [
      'Lighthouse 95+ Core Web Vitals speed with pre-rendered SEO HTML',
      'Direct WhatsApp click-to-chat, call tracking, and lead brief routing',
      'Custom React / TypeScript / Next.js architecture — zero bloated templates',
      'LocalBusiness & FAQ Schema markup plus Google Search Console setup',
      'Free SSL, domain DNS configuration, and 1-year cloud hosting guidance',
      'Responsive mobile-first layouts tested across Android, iOS & desktop',
    ],
    useCases: [
      'Clinics, Hospitals & Diagnostic Labs in Gomti Nagar, Hazratganj & Aliganj',
      'Restaurants, Bakeries & Hotels seeking commission-free direct bookings',
      'Coaching Institutes, Schools & Ed-Tech Academies across Uttar Pradesh',
      'Builders, Real Estate Brokers, Law Chambers & Service Agencies',
    ],
    faqs: [
      {
        q: 'How much does website development cost in Lucknow with Sidra Motion?',
        a: 'Our Starter Basic Website starts at ₹4,999 (48-hour launch), Pro Custom 5-Page Website is ₹12,499, Fast-Track React Website is ₹14,999, and full Business Premium / E-commerce platforms start from ₹24,999.',
      },
      {
        q: 'Do you build custom-coded websites instead of slow WordPress themes?',
        a: 'Yes. We engineer custom React, Next.js, and TypeScript websites with clean semantic HTML, instant hydration, and pre-rendered SEO metadata so your site outranks template competitors.',
      },
      {
        q: 'Will my Lucknow business website appear on Google Search & Maps?',
        a: 'Every build includes clean H1–H6 structure, canonical tags, XML sitemap, Schema.org LocalBusiness markup, and Google Business Profile link integration.',
      },
    ],
    ctaTab: 'web',
    footerLabel: 'Website Development Company in Lucknow',
  },
  {
    slug: '/website-designer-lucknow',
    title: 'Website Designer in Lucknow | Custom UI/UX & Responsive Sites – Sidra Motion',
    description:
      'Hire an experienced Website Designer in Lucknow for modern, high-converting business websites, landing pages, and brand portals. Call or WhatsApp +91 6306348371.',
    h1: 'Website Designer in Lucknow',
    eyebrow: 'SIDRA MOTION • CUSTOM UI/UX & BRAND DESIGN LUCKNOW',
    intro:
      'Custom UI/UX website design tailored for Lucknow businesses — fast loading, conversion-focused layouts, dark & light brand systems, and clean mobile experience.',
    kind: 'lucknow-service',
    changefreq: 'weekly',
    priority: '0.9',
    startingPrice: '₹4,999 / project',
    deliveryTime: '48 Hours – 4 Days',
    highlights: [
      'Bespoke brand-matched visual hierarchy, typography, and color systems',
      'Mobile-first thumb-friendly navigation with instant WhatsApp & call CTAs',
      'Interactive rate cards, cost estimators, and service showcase modals',
      'Accessible contrast, crisp SVG iconography, and WebP optimized media',
    ],
    useCases: [
      'High-converting Google Ads & Meta Ads landing pages',
      'Portfolio websites for doctors, advocates, architects & creators',
      'Product catalog portals with WhatsApp inquiry and instant quote PDFs',
    ],
    faqs: [
      {
        q: 'What makes Sidra Motion different from freelance web designers in Lucknow?',
        a: 'We combine senior UI/UX design, commercial copywriting, custom React engineering, and local SEO under one studio led by Anwar Haider—no generic drag-and-drop templates.',
      },
      {
        q: 'Can you redesign my existing slow or outdated business website?',
        a: 'Yes. We audit your current URLs, preserve your Google rankings with 301 redirects, and upgrade both visual UI and Core Web Vitals within days.',
      },
    ],
    ctaTab: 'web',
    footerLabel: 'Website Designer in Lucknow',
  },
  {
    slug: '/software-company-lucknow',
    title: 'Software Company in Lucknow | Custom Business & POS Software – Sidra Motion',
    description:
      'Trusted Software Company in Lucknow, India building custom ERP, CRM, billing POS, clinic & Hajj/Umrah software. 50+ live demos available. WhatsApp +91 6306348371.',
    h1: 'Software Company in Lucknow',
    eyebrow: 'SIDRA MOTION • CUSTOM SOFTWARE ENGINEERING LUCKNOW',
    intro:
      'Enterprise-grade custom software, offline-first POS billing, and industry-ready ERP systems engineered in Lucknow for Indian & global businesses.',
    kind: 'lucknow-service',
    changefreq: 'weekly',
    priority: '0.9',
    startingPrice: '₹14,999 – ₹75,000+',
    deliveryTime: '3 – 14 Days',
    highlights: [
      '57 interactive industry software prototypes ready for live walkthrough',
      'Offline-capable billing counters with automatic cloud synchronization',
      'Thermal receipt printing (58mm/80mm), barcode scanning & WhatsApp bills',
      'Zero per-seat monthly SaaS lock-in with full business ownership options',
    ],
    useCases: [
      'Clinic Suite Pro & ClinicMate OPD Management for Doctors & Hospitals',
      'KarwanMate ERP for Hajj, Umrah & Ziyarat Tour Operators',
      'Retail POS for Mobile Shops, Jewellery, Garments & Supermarkets',
      'Custom Factory, Oil Mill, Laundry & Advocate Chamber Management',
    ],
    faqs: [
      {
        q: 'Can I test a live demo before ordering custom software in Lucknow?',
        a: 'Yes! Explore 50+ interactive industry demos right on our website or message +91 6306348371 on WhatsApp for a guided live screen-share demo.',
      },
      {
        q: 'Does your software run without continuous internet?',
        a: 'Yes. Our billing and counter software modules work offline with local persistence and automatically sync backups when internet reconnects.',
      },
    ],
    ctaTab: 'demos',
    footerLabel: 'Software Company in Lucknow',
  },
  {
    slug: '/seo-company-lucknow',
    title: 'SEO Company in Lucknow | Technical, Local & On-Page SEO – Sidra Motion',
    description:
      'Results-driven SEO Company in Lucknow offering Technical SEO, On-Page SEO, Off-Page backlinks, Local Google Maps SEO, and Core Web Vitals optimization.',
    h1: 'SEO Company in Lucknow',
    eyebrow: 'SIDRA MOTION • 12-PHASE TECHNICAL & LOCAL SEO',
    intro:
      'Complete 12-phase SEO execution — Technical SEO, On-Page, Local Google Maps, Content & E-commerce SEO — built to move your business from Page 2 to top Google rankings and real leads.',
    kind: 'lucknow-service',
    changefreq: 'weekly',
    priority: '0.9',
    startingPrice: 'Custom Monthly & Project Plans',
    deliveryTime: '7-Day Technical Fix + Monthly Growth',
    highlights: [
      'Full 160-point SEO Audit & Technical Repair (broken tags, soft-404s, sitemaps)',
      'Google Business Profile (GBP) optimization for Lucknow Maps Pack rankings',
      'High-intent local keyword landing pages with single-H1 & FAQ Schema',
      'Core Web Vitals speed optimization and Search Console indexing tracking',
    ],
    useCases: [
      'Local service businesses aiming for Top 3 in Lucknow Google Maps',
      'Healthcare clinics, travel agencies, and coaching institutes',
      'React/SPA websites suffering from poor crawlability or duplicate titles',
    ],
    faqs: [
      {
        q: 'Why is my website stuck on Page 2 (Position 15–20) in Google Search Console?',
        a: 'Common culprits include client-side SPA pages with thin initial HTML, duplicate headings/content across city pages, soft-404 errors, slow mobile speed, and weak local citations—all of which our 12-phase SEO audit resolves.',
      },
      {
        q: 'Do you optimize Google Business Profile (Google Maps) as well?',
        a: 'Yes, Phase F of our checklist covers GBP primary/secondary categories, NAP consistency, UTM attribution, local citations, and verified review links.',
      },
    ],
    ctaTab: 'digital-marketing',
    footerLabel: 'SEO Company in Lucknow',
  },
  {
    slug: '/seo-services-lucknow',
    title: 'SEO Services in Lucknow | Complete SEO Checklist & Growth – Sidra Motion',
    description:
      'Comprehensive SEO Services in Lucknow covering Audit, Keyword Research, On-Page, Technical, Local GBP & Link Building. Message directly on WhatsApp +91 6306348371.',
    h1: 'SEO Services in Lucknow',
    eyebrow: 'SIDRA MOTION • TRANSPARENT A–L SEO DELIVERABLES',
    intro:
      'Transparent, checklist-driven SEO services covering everything from technical audits and schema markup to local rank tracking and monthly Search Console reporting.',
    kind: 'lucknow-service',
    changefreq: 'weekly',
    priority: '0.9',
    startingPrice: 'Transparent Deliverable Pricing',
    deliveryTime: 'Immediate Audit + Ongoing Execution',
    highlights: [
      '12 structured phases (A–L) covering 160 measurable SEO deliverables',
      'On-page title, meta, H1–H6, internal link, and canonical cleanup',
      'Rich Results Schema (LocalBusiness, FAQPage, Product, VideoObject)',
      'Monthly GA4 & Search Console CTR, impressions, and position reports',
    ],
    useCases: [
      'E-commerce catalogs needing Product Schema and category SEO',
      'B2B software & SaaS companies targeting Pan-India & global search',
      'Local Lucknow clinics, salons, hotels & real estate portals',
    ],
    faqs: [
      {
        q: 'Can I pick individual SEO services like Technical Audit or Local SEO only?',
        a: 'Yes. On our Digital Marketing Complete Service page you can inspect all 160 deliverables and request any single phase or full monthly SEO retainer on WhatsApp.',
      },
    ],
    ctaTab: 'digital-marketing',
    footerLabel: 'SEO Services in Lucknow',
  },
  {
    slug: '/custom-erp-software-lucknow',
    title: 'Custom ERP Software Development in Lucknow | Sidra Motion',
    description:
      'Custom ERP Software Development in Lucknow for inventory, multi-branch billing, HR, accounting, and GST compliance. Request a live demo on WhatsApp +91 6306348371.',
    h1: 'Custom ERP Software Development in Lucknow',
    eyebrow: 'SIDRA MOTION • BESPOKE ENTERPRISE ERP LUCKNOW',
    intro:
      'Unified ERP platforms connecting billing, multi-warehouse stock, staff permissions, vendor ledgers, and automated WhatsApp reporting in real time.',
    kind: 'lucknow-service',
    changefreq: 'weekly',
    priority: '0.9',
    startingPrice: '₹42,000 – ₹75,000+',
    deliveryTime: '7 – 21 Days',
    highlights: [
      'Tailored strictly around your physical factory, retail, or office workflow',
      'Role-based access control (Owner, Manager, Cashier, Storekeeper, Staff)',
      'GST-ready sales/purchase registers, P&L dashboards, and audit logs',
      'Direct WhatsApp notifications for invoices, low stock & daily summaries',
    ],
    useCases: [
      'Flour & Oil Mills (Weighbridge Kanta integration & Farmer Grain Khata)',
      'Multi-branch retail chains, wholesalers, and distributors',
      'Hospitals, Polyclinics, Schools, and Travel Agencies',
    ],
    faqs: [
      {
        q: 'Why build a custom ERP instead of buying generic boxed software?',
        a: 'Generic software forces your staff to adapt to rigid fields. Our custom ERP mirrors your exact Hindi/English terminology, pricing rules, approval flows, and WhatsApp alerts.',
      },
    ],
    ctaTab: 'software',
    footerLabel: 'Custom ERP Software Development in Lucknow',
  },
  {
    slug: '/crm-software-development-lucknow',
    title: 'CRM Software Development Lucknow | Lead & WhatsApp Automation – Sidra Motion',
    description:
      'Custom CRM Software Development in Lucknow to manage leads, follow-ups, WhatsApp reminders, and sales pipelines without monthly per-seat fees.',
    h1: 'CRM Software Development in Lucknow',
    eyebrow: 'SIDRA MOTION • LEAD & WHATSAPP CRM LUCKNOW',
    intro:
      'Tailored CRM systems with lead tracking, automated follow-up reminders, PDF quotation generators, and one-click WhatsApp customer communication—without per-user monthly fees.',
    kind: 'lucknow-service',
    changefreq: 'weekly',
    priority: '0.9',
    startingPrice: '₹24,999+',
    deliveryTime: '5 – 12 Days',
    highlights: [
      'Capture leads automatically from website forms, WhatsApp & ad campaigns',
      'Visual pipeline stages (New, Contacted, Demo Done, Quoted, Won/Lost)',
      '1-click WhatsApp follow-up templates and installment payment reminders',
      'Branded PDF quotations, invoices & team assignment performance tracking',
    ],
    useCases: [
      'Real Estate builders & brokers tracking site visits and plot installments',
      'Hajj/Umrah travel operators managing pilgrim follow-ups and Baaki balances',
      'Coaching centers, B2B wholesalers & service agencies',
    ],
    faqs: [
      {
        q: 'Are there recurring per-user charges like Zoho or Salesforce?',
        a: 'No. We build self-hosted or dedicated cloud CRMs where you can add your sales managers and executives without expensive per-seat subscriptions.',
      },
    ],
    ctaTab: 'software',
    footerLabel: 'CRM Software Development in Lucknow',
  },
  {
    slug: '/business-automation-lucknow',
    title: 'Business Automation Company Lucknow | WhatsApp & Workflow Bots – Sidra Motion',
    description:
      'Leading Business Automation Company in Lucknow automating billing, WhatsApp alerts, inventory sync, and reporting workflows for SMEs. Call +91 6306348371.',
    h1: 'Business Automation Company in Lucknow',
    eyebrow: 'SIDRA MOTION • WORKFLOW & WHATSAPP AUTOMATION',
    intro:
      'Eliminate repetitive manual entry with automated invoicing, WhatsApp customer notifications, staff task dispatch, and real-time owner analytics dashboards.',
    kind: 'lucknow-service',
    changefreq: 'weekly',
    priority: '0.8',
    startingPrice: '₹14,999+',
    deliveryTime: '3 – 10 Days',
    highlights: [
      'Automated WhatsApp receipts, appointment reminders & balance follow-ups',
      'Order-to-kitchen, reception-to-doctor & counter-to-pharmacy live sync',
      'Automated daily closing revenue & expense summaries for owners',
      'Custom web hooks connecting forms, spreadsheets, POS & cloud databases',
    ],
    useCases: [
      'Reception-to-Doctor-to-Pharmacy automated clinic queue & billing',
      'Laundry drop-off to wash-stage to customer WhatsApp ready alerts',
      'Automated e-commerce & bakery order confirmation workflows',
    ],
    faqs: [
      {
        q: 'Can you automate WhatsApp alerts without breaking our current billing flow?',
        a: 'Yes, we integrate clean 1-click WhatsApp dispatch and webhook notifications directly into your existing or new counter dashboard.',
      },
    ],
    ctaTab: 'solutions',
    footerLabel: 'Business Automation Company in Lucknow',
  },
  {
    slug: '/mobile-app-development-lucknow',
    title: 'Mobile App Development Company Lucknow | Android, iOS & PWA – Sidra Motion',
    description:
      'Reliable Mobile App Development Company in Lucknow building Android, iOS, and installable Progressive Web Apps (PWA) for local businesses and enterprises.',
    h1: 'Mobile App Development Company in Lucknow',
    eyebrow: 'SIDRA MOTION • ANDROID, iOS & PWA ENGINEERING',
    intro:
      'Custom Android, iOS, and Progressive Web Apps engineered in Lucknow for sub-second speed, offline sync, push notifications, and seamless customer engagement.',
    kind: 'lucknow-service',
    changefreq: 'weekly',
    priority: '0.8',
    startingPrice: '₹24,999+',
    deliveryTime: '7 – 21 Days',
    highlights: [
      'Cross-platform Android & iOS apps plus zero-friction installable PWAs',
      'Staff companion apps (Reception Intake, Tour Manager, Delivery Rider)',
      'Razorpay/UPI payment integration, OTP login & push alerts',
      'Offline-ready local storage with automatic background cloud sync',
    ],
    useCases: [
      'Clinic Receptionist Android App with live Doctor beep alerts',
      'Hajj & Umrah Staff Mobile Manager App for Maulana & group leaders',
      'Coaching Institute Encrypted Video Player App & Customer Ordering Apps',
    ],
    faqs: [
      {
        q: 'Should my business build an Android app or a Progressive Web App (PWA)?',
        a: 'For customer ordering or staff dashboards that need instant updates without Play Store delays, a PWA works great; for hardware device lock, audio alarms, or Play Store distribution, we build native/hybrid Android & iOS apps.',
      },
    ],
    ctaTab: 'web',
    footerLabel: 'Mobile App Development Company in Lucknow',
  },
  {
    slug: '/pos-billing-software-lucknow',
    title: 'POS Billing Software Lucknow | GST & Offline Retail POS – Sidra Motion',
    description:
      'Fast POS Billing Software in Lucknow for retail shops, restaurants, pharmacies, and supermarkets. Works offline with barcode & thermal print support.',
    h1: 'POS Billing Software in Lucknow',
    eyebrow: 'SIDRA MOTION • GST & OFFLINE COUNTER POS LUCKNOW',
    intro:
      'Offline-capable GST billing, dual IMEI & barcode scanning, 58mm/80mm thermal receipt printing, and live stock alerts engineered for busy retail counters in Lucknow.',
    kind: 'lucknow-service',
    changefreq: 'weekly',
    priority: '0.8',
    startingPrice: '₹24,999 / one-time license',
    deliveryTime: '2 – 5 Days',
    highlights: [
      'Lightning-fast thermal & barcode billing (works even if Wi-Fi drops)',
      'Cash, UPI, Card, Credit Khata & split-payment reconciliation',
      'Dual IMEI/serial tracking for mobile shops & batch/expiry for pharmacies',
      'Restaurant KOT printing, table split bills & GST tax reports',
    ],
    useCases: [
      'Mobile & Electronics Stores (IMEI + Repair Job Cards)',
      'Restaurants, Cafes & Bakeries (KOT + Custom Cake Orders)',
      'Supermarkets, Garment Boutiques, Pharmacies & Hardware Stores',
    ],
    faqs: [
      {
        q: 'Which printers and scanners work with Sidra Motion POS?',
        a: 'All standard USB/Bluetooth 58mm & 80mm thermal receipt printers, barcode label printers, and 1D/2D barcode scanners work out of the box.',
      },
    ],
    ctaTab: 'software',
    footerLabel: 'POS Billing Software in Lucknow',
  },
  {
    slug: '/clinic-management-software-lucknow',
    title: 'Clinic Management Software Lucknow | OPD, Token & Rx – Sidra Motion',
    description:
      'ClinicMate & Clinic Suite Pro in Lucknow starting ₹14,999/year. 10-second WhatsApp prescriptions, Reception Android app, Doctor & Pharmacy desktop + 3 months SEO.',
    h1: 'Clinic Management Software in Lucknow',
    eyebrow: 'SIDRA MOTION • CLINIC SUITE PRO & CLINICMATE',
    intro:
      'Complete OPD & clinic management suite with Receptionist Android App, Doctor Desktop with 22+ medicines & 18+ lab tests, 1-click WhatsApp prescriptions, and live Pharmacy billing.',
    kind: 'lucknow-service',
    changefreq: 'weekly',
    priority: '0.8',
    startingPrice: '₹14,999 / 1 Year (4-in-1 Bundle)',
    deliveryTime: '24 – 48 Hours Setup',
    highlights: [
      'Reception Android App with loud 3-pulse Beep + Next Patient flashing warning',
      'Doctor Desktop with 22+ pre-loaded medicines, 18+ Jaanch tests & WhatsApp Rx',
      'Pharmacy Desktop billing synced with Doctor fee & live Paid status',
      'Doctor Public Website + 3 Months FREE SEO + 1 Official Clinic Email',
    ],
    useCases: [
      'Family Physicians, Polyclinics & General OPD Clinics in Lucknow',
      'Dental Clinics (32-teeth charting), Eye Hospitals & Pathology Labs',
      'Multi-doctor consultation centers needing TV token display screens',
    ],
    faqs: [
      {
        q: 'What is included in the ₹14,999/Year Clinic Suite Pro bundle?',
        a: 'You get all 4 connected platforms—Doctor Public Website, Receptionist Android App, Doctor Desktop Software, and Pharmacy Billing Software—plus 3 months FREE local SEO and 1 year FREE professional clinic email.',
      },
    ],
    ctaTab: 'clinic',
    footerLabel: 'Clinic Management Software in Lucknow',
  },
  {
    slug: '/ecommerce-development-lucknow',
    title: 'E-commerce Website Development Lucknow | Online Store & UPI – Sidra Motion',
    description:
      'Complete E-commerce Website Development in Lucknow with Razorpay/UPI, COD, live inventory, and WhatsApp order alerts. Launch your online store with Sidra Motion.',
    h1: 'E-commerce Website Development in Lucknow',
    eyebrow: 'SIDRA MOTION • ZERO-COMMISSION ONLINE STORES',
    intro:
      'Zero-commission online storefronts for retail shops, boutiques, bakeries, and wholesalers in Lucknow with instant UPI, Razorpay checkout, and automated WhatsApp order alerts.',
    kind: 'lucknow-service',
    changefreq: 'weekly',
    priority: '0.8',
    startingPrice: '₹34,999 (Complete Storefront)',
    deliveryTime: '5 – 10 Days',
    highlights: [
      'Up to 100+ products with size, flavor, color & weight variants',
      'Razorpay, PhonePe/UPI, Cards, Net Banking & Cash on Delivery (COD)',
      'Live stock counter dashboard synced with your physical shop POS',
      'Discount coupons, delivery pin validator & Product Schema SEO',
    ],
    useCases: [
      'Chikankari, Garment Boutiques & Jewellery Showrooms in Lucknow',
      'Custom Cake Bakeries, Sweet Shops & Cloud Kitchens',
      'Mobile Retailers, Dry Fruits, Cosmetics & Electronics Wholesalers',
    ],
    faqs: [
      {
        q: 'Do you charge any per-order commission like marketplaces?',
        a: 'Zero commission! Payments settle directly into your Razorpay/UPI bank account and you own your customer list.',
      },
    ],
    ctaTab: 'web',
    footerLabel: 'E-commerce Website Development in Lucknow',
  },
  {
    slug: '/video-drm-software-lucknow',
    title: 'Affordable Video DRM Software in Lucknow & Global | Encrypted LMS – Sidra Motion',
    description:
      'Affordable Video DRM Software in Lucknow & worldwide. Protect online & offline video courses with Widevine, FairPlay, AES-256 encryption, screen-recording block & watermark.',
    h1: 'Affordable Video DRM Software in Lucknow',
    eyebrow: 'SIDRA MOTION • ANTI-PIRACY VIDEO DRM & COACHING LMS',
    intro:
      'End-to-end Video DRM software, Multi-DRM (Widevine/FairPlay) LMS protection, screen-recording blocking, and encrypted video streaming for coaching institutes & global ed-tech brands.',
    kind: 'video-drm',
    changefreq: 'weekly',
    priority: '0.9',
    startingPrice: '₹14,999 – ₹54,999+',
    deliveryTime: '3 – 10 Days',
    footerLabel: 'Affordable Video DRM Software in Lucknow',
  },
  {
    slug: '/offline-encrypted-video-classes-lucknow',
    title: 'Offline Encrypted Video Classes Software in Lucknow | Pendrive & App LMS – Sidra Motion',
    description:
      'Offline Encrypted Video Classes Software in Lucknow for coaching centers & teachers. Secure pendrive & Android/Windows video lectures with AES-256 encryption & 1-device lock.',
    h1: 'Offline Encrypted Video Classes Software in Lucknow',
    eyebrow: 'SIDRA MOTION • PENDRIVE & OFFLINE APP ENCRYPTION',
    intro:
      'Secure offline video player & coaching LMS with AES-256 encryption, hardware 1-device binding, course expiry control, dynamic student watermark, and screen-capture protection.',
    kind: 'video-drm',
    changefreq: 'weekly',
    priority: '0.9',
    startingPrice: '₹14,999 (Offline Encrypted Player)',
    deliveryTime: '3 – 5 Days',
    footerLabel: 'Offline Encrypted Video Classes Software in Lucknow',
  },
  {
    slug: '/erp-software-development-company-lucknow',
    title: 'ERP Software Development Company in Lucknow | Custom Business ERP – Sidra Motion',
    description:
      'Top ERP Software Development Company in Lucknow serving India & global clients. Custom inventory, GST billing, CRM, HR, clinic & Hajj/Umrah ERP systems. WhatsApp +91 6306348371.',
    h1: 'ERP Software Development Company in Lucknow',
    eyebrow: 'SIDRA MOTION • MULTI-BRANCH ENTERPRISE ERP',
    intro:
      'Custom enterprise ERP software development for manufacturing, retail, healthcare, travel, and multi-branch businesses in Lucknow and worldwide.',
    kind: 'lucknow-service',
    changefreq: 'weekly',
    priority: '0.9',
    startingPrice: '₹42,000 – ₹75,000+',
    deliveryTime: '7 – 21 Days',
    highlights: [
      'Central head-office inventory control & inter-branch stock transfers',
      'Purchase, vendor payables, Kharch Parcha & automated GST ledgers',
      'Role-based employee permissions, audit logs & live mobile owner view',
      'WhatsApp automated order, dispatch & payment balance alerts',
    ],
    useCases: [
      'Manufacturing, Flour/Oil Mills & Printing Presses',
      'Multi-outlet restaurants, hotels & retail chains',
      'Healthcare hospitals, educational campuses & travel networks',
    ],
    faqs: [
      {
        q: 'Can Sidra Motion migrate our Excel sheets and old billing data into a new ERP?',
        a: 'Yes. We cleanly import your existing customer ledgers, SKU catalogs, and opening stock balances with zero operational downtime.',
      },
    ],
    ctaTab: 'software',
    footerLabel: 'ERP Software Development Company in Lucknow',
  },
  {
    slug: '/hajj-umrah-software',
    title: 'Hajj & Umrah Software for Travel Agencies | Sidra Motion',
    description:
      'Complete Hajj and Umrah Software for tour operators: pilgrim CRM, visa & passport tracking, package billing, hotel & flight allocation, and WhatsApp updates. ₹14,999/Year.',
    h1: 'Haj & Umrah Software, Website & Mobile Manager App',
    eyebrow: 'COMPLETE HAJJ & UMRAH TRAVEL AGENCY DIGITAL SUITE',
    intro:
      'Dedicated Hajj and Umrah agency management software built for Indian travel operators and Kafila organizers to manage Zayreen bookings, passports, Makkah–Madinah rooms, QR passes, A-to-Z expenses, and staff tasks.',
    kind: 'hajj-umrah',
    changefreq: 'weekly',
    priority: '0.9',
    footerLabel: 'Hajj & Umrah Software',
  },
  {
    slug: '/video-production-lucknow',
    title: 'Video Production Company in Lucknow | Sidra Motion',
    description:
      'Top video production company in Lucknow for 4K corporate films, brand commercials, reels & product shoots. 24–72 hr post-production. Call +91 6306348371.',
    h1: 'Video Production House in Lucknow',
    eyebrow: 'SIDRA MOTION • 4K COMMERCIAL VIDEO PRODUCTION LUCKNOW',
    intro:
      'End-to-end 4K corporate film production, promotional brand commercials, real estate walkthroughs, and viral social media video production in Lucknow by Sidra Motion.',
    kind: 'lucknow-service',
    changefreq: 'weekly',
    priority: '0.9',
    startingPrice: '₹499 – ₹2,499/min (Rate Card)',
    deliveryTime: '24 – 72 Hours Post-Shoot',
    highlights: [
      'On-location 4K cinematography in Lucknow & Pan-India with Syed Shuja',
      'DaVinci Resolve film color grading (Log-C, S-Log3, C-Log to Rec.709)',
      '3D motion graphics, kinetic typography, VFX & broadcast audio mastering',
      'High-retention Reels, Shorts, YouTube documentaries & corporate films',
    ],
    useCases: [
      'Showroom, Restaurant, Hotel & Real Estate 4K launch films in Lucknow',
      'Founder personal branding Reels & multi-cam podcasts',
      'Apparel, D2C & FMCG product ad campaigns',
    ],
    faqs: [
      {
        q: 'Do you handle both shooting in Lucknow and remote video editing?',
        a: 'Yes! Our crew shoots on-location in Lucknow and nearby cities, and we also edit raw 4K footage sent via Google Drive/Frame.io for clients globally.',
      },
    ],
    ctaTab: 'creative',
    footerLabel: 'Video Production House in Lucknow',
  },
  {
    slug: '/video-editing-services-lucknow',
    title: 'Best Video Editing Company in Lucknow | Sidra Motion',
    description:
      'Best video editing company in Lucknow for 4K Reels, YouTube, corporate films & color grading. 24–48 hr delivery from ₹499. Call/WhatsApp +91 6306348371.',
    h1: 'Best Video Editing Company & Services in Lucknow',
    eyebrow: 'SIDRA MOTION • HIGH-RETENTION POST-PRODUCTION LUCKNOW',
    intro:
      'Fast, studio-grade video editing, DaVinci color grading, sound design, and motion graphics services in Lucknow for brands, creators, and businesses.',
    kind: 'lucknow-service',
    changefreq: 'weekly',
    priority: '0.9',
    startingPrice: '₹499/video · ₹799/reel',
    deliveryTime: '24 – 48 Hours',
    highlights: [
      'Instagram Reels & YouTube Shorts with Frame-1 hooks & kinetic subtitles',
      'Long-form YouTube retention editing with 2.5D parallax & micro-SFX',
      'Cinematic DaVinci Resolve color grading & de-reverb vocal cleanup',
      '2D/3D Motion Graphics, logo reveals & high-CTR YouTube thumbnails (₹299)',
    ],
    useCases: [
      'YouTube creators, educators & podcast channels',
      'Instagram Reels campaigns for boutiques, salons, doctors & restaurants',
      'Wedding highlight films, corporate event recaps & ad creatives',
    ],
    faqs: [
      {
        q: 'What are your base video editing rates?',
        a: 'Basic Video Editing starts at ₹499/video, Instagram Reels/Shorts with retention captions at ₹799/reel, Motion Graphics at ₹1,499/scene, and Premium Editing & VFX at ₹2,499/min.',
      },
      {
        q: 'Why choose Sidra Motion as your video editing agency near you in Lucknow?',
        a: 'We deliver broadcast-grade Premiere Pro, After Effects, and DaVinci Resolve edits within 24–48 hours, serving brands and creators across Lucknow and remotely worldwide.',
      },
    ],
    ctaTab: 'creative',
    footerLabel: 'Video Editing Services in Lucknow',
  },
  {
    slug: '/kot-pos-spot-billing-software',
    title: 'POS GST Invoice, Spot Billing & KOT Software | Sidra Motion',
    description:
      'Offline-ready POS machine GST invoice, spot billing & restaurant/cloud kitchen KOT software in Lucknow. 58mm/80mm thermal print & WhatsApp bills. +91 6306348371.',
    h1: 'POS Machine GST Invoice, Spot Billing & Restaurant KOT Software',
    eyebrow: 'SIDRA MOTION • RESTAURANT KOT, CLOUD KITCHEN & RETAIL SPOT BILLING',
    intro:
      'Zero-latency kitchen order ticket (KOT) software, cloud kitchen order punch, and offline-capable GST invoice spot billing engineered for restaurants, bakeries, and field/counter billing in Lucknow.',
    kind: 'lucknow-service',
    changefreq: 'weekly',
    priority: '0.8',
    startingPrice: '₹24,999 / one-time license',
    deliveryTime: '2 – 5 Days',
    highlights: [
      'Instant thermal Kitchen Order Ticket (KOT) printing & Kitchen Display System (KDS)',
      'Table QR ordering, captain tablet order punch & split-bill GST invoices',
      'Works offline with USB/Bluetooth 58mm & 80mm thermal spot billing printers',
      'Cloud kitchen order dispatch, recipe ingredient tracking & WhatsApp digital bills',
    ],
    useCases: [
      'Restaurants, Cafes & Multi-Counter Dining Halls in Lucknow',
      'Cloud Kitchens & Custom Cake Bakeries managing KOT & advance orders',
      'Retail & Wholesale Counters needing fast GST spot billing invoices',
    ],
    faqs: [
      {
        q: 'Does this software support both thermal KOT printing and GST invoices?',
        a: 'Yes. It prints kitchen order tickets (KOT) under 1 second and generates compliant GST customer bills on standard 58mm/80mm thermal printers.',
      },
    ],
    ctaTab: 'software',
    footerLabel: 'POS GST & Restaurant KOT Software',
  },
  {
    slug: '/real-estate-software-lucknow',
    title: 'Real Estate Software Company in Lucknow | CRM & ERP – Sidra Motion',
    description:
      'Custom Real Estate Software & CRM in Lucknow for builders and property dealers: lead tracking, plot inventory, installment schedules, and WhatsApp follow-ups.',
    h1: 'Real Estate Software Company in Lucknow',
    eyebrow: 'SIDRA MOTION • BUILDER & BROKER CRM / ERP LUCKNOW',
    intro:
      'Custom real estate CRM and ERP software engineered in Lucknow to manage property leads, site visits, plot/unit inventory matrices, payment milestones, and automated WhatsApp reminders.',
    kind: 'lucknow-service',
    changefreq: 'weekly',
    priority: '0.9',
    startingPrice: '₹24,999 – ₹65,000+',
    deliveryTime: '5 – 14 Days',
    highlights: [
      'Interactive plot, flat & commercial unit availability matrix (Available/Booked/Sold)',
      'Lead capture from website, MagicBricks, 99acres & Meta Lead Ads',
      'Site visit scheduling, broker commission logs & installment reminders',
      'High-impact property showcase website with drone video walkthroughs',
    ],
    useCases: [
      'Township developers & colonizers around Lucknow, Shaheed Path & Sultanpur Road',
      'Real estate agencies & channel partners managing multi-agent follow-ups',
      'Luxury apartment & commercial tower launch portals',
    ],
    faqs: [
      {
        q: 'Can buyers view available plots and request brochures directly on WhatsApp?',
        a: 'Yes. Every property portal includes live unit filters, interactive Google Maps highlights, and one-tap WhatsApp brochure & site-visit scheduling.',
      },
    ],
    ctaTab: 'solutions',
    footerLabel: 'Real Estate Software Company in Lucknow',
  },
  {
    slug: '/posters',
    title: 'Sidra Motion — Commercial Graphic Ad Posters Gallery',
    description:
      "Explore Sidra Motion's commercial graphic design and social media ad poster gallery for businesses in Lucknow and worldwide.",
    h1: 'Sidra Motion Ad Posters (100% Real Graphic Design)',
    eyebrow: 'PROFESSIONAL GRAPHIC DESIGN SUITE',
    intro:
      'Built strictly with clean typography, crisp pricing cards, and zero AI clutter. Ready for Instagram, Facebook, and WhatsApp Status.',
    kind: 'posters',
    changefreq: 'monthly',
    priority: '0.7',
    footerLabel: 'Graphic Ad Posters',
  },
];

export const SEO_PAGE_MAP = new Map<string, SeoPageConfig>(
  SEO_PAGES.map((p) => [p.slug, p])
);

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\.html$/i, '').replace(/\/+$/, '');
  if (cleaned === '/posters') return '/posters';
  if (cleaned === '/hajj-umrah-tours') return '/hajj-umrah-software';
  return cleaned || '/';
}
