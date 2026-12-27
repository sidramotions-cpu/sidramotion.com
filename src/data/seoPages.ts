export type SeoPageKind =
  | 'home'
  | 'digital-marketing'
  | 'hajj-umrah'
  | 'posters'
  | 'video-drm'
  | 'video-editing'
  | 'lucknow-service';

export interface SeoPageConfig {
  slug: string;
  title: string;
  description: string;
  h1: string;
  eyebrow: string;
  intro: string;
  kind: SeoPageKind;
  noindex?: boolean;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
  schemaType?: 'Service' | 'SoftwareApplication';
  schemaCategory?: string;
  startingPrice?: string;
  deliveryTime?: string;
  highlights?: string[];
  useCases?: string[];
  faqs?: Array<{ q: string; a: string }>;
  relatedSlugs?: string[];
  ctaTab?: 'demos' | 'solutions' | 'creative' | 'web' | 'software' | 'hajj' | 'clinic' | 'digital-marketing';
  footerLabel: string;
}

export const SEO_PAGES: SeoPageConfig[] = [
  {
    slug: '/',
    title: 'Sidra Motion | Video Editing Studio & Software Company Lucknow',
    description:
      'Sidra Motion Lucknow: 4K video editing (Reels, YouTube & ads), custom ERP/POS software, ClinicMate OPD & fast React websites. WhatsApp +91 6306348371.',
    h1: 'Video Editing Studio & Software Company in Lucknow',
    eyebrow: 'VIDEO EDITING STUDIO & SOFTWARE ENGINEERING IN LUCKNOW',
    intro:
      'Dedicated video editing and 4K commercial production alongside custom business software, POS billing, and React websites for clients in Lucknow and remotely.',
    kind: 'home',
    changefreq: 'daily',
    priority: '1.0',
    footerLabel: 'Home',
  },
  {
    slug: '/digital-marketing',
    title: 'SEO Company in Lucknow & Digital Marketing Agency | Sidra Motion',
    description:
      'SEO company in Lucknow for Google Search & Maps ranking, technical SEO audits, Google/Meta Ads & 160-step checklist. Call/WhatsApp +91 6306348371.',
    h1: 'SEO Company & Digital Marketing Agency in Lucknow',
    eyebrow: 'DIGITAL MARKETING & SEO SERVICES IN LUCKNOW',
    intro:
      'Complete Digital Marketing & SEO Company in Lucknow helping local businesses and global brands rank on Google Search & Maps. Browse 76 marketing services across 12 disciplines and our 160-deliverable SEO checklist.',
    kind: 'digital-marketing',
    changefreq: 'weekly',
    priority: '0.9',
    schemaType: 'Service',
    schemaCategory: 'Digital Marketing & SEO Services',
    faqs: [
      {
        q: 'What makes Sidra Motion an effective SEO company in Lucknow?',
        a: 'We execute a transparent 12-phase, 160-step SEO checklist covering technical Core Web Vitals, Google Search Console indexing, LocalBusiness schema, Google Business Profile optimization, and city-targeted landing pages.',
      },
      {
        q: 'Do you handle Local SEO and Google Business Profile (GMB) ranking in Lucknow?',
        a: 'Yes. We optimize Google Maps categories, local citations, service-area landing pages across Lucknow and Uttar Pradesh, and track keyword positions weekly in Google Search Console.',
      },
      {
        q: 'How do I start a Digital Marketing or SEO campaign with Sidra Motion?',
        a: 'Message +91 6306348371 on WhatsApp or email contact@sidramotion.com with your website URL to receive an immediate technical SEO & growth action plan.',
      },
    ],
    relatedSlugs: [
      '/website-development-company-lucknow',
      '/ecommerce-development-lucknow',
      '/video-editing-agency-lucknow',
    ],
    footerLabel: 'Digital Marketing & SEO Company in Lucknow',
  },
  {
    slug: '/website-development-company-lucknow',
    title: 'Website Development Company in Lucknow | Fast React & Next.js',
    description:
      'Custom React & Next.js website development company in Lucknow with pre-rendered SEO, WhatsApp lead routing & free SSL setup. Message +91 6306348371.',
    h1: 'Website Development Company in Lucknow',
    eyebrow: 'SIDRA MOTION • CUSTOM WEB ENGINEERING IN LUCKNOW',
    intro:
      'High-speed, mobile-first React & Next.js websites engineered in Lucknow with pre-rendered semantic HTML, WhatsApp lead routing, and technical local SEO.',
    kind: 'lucknow-service',
    changefreq: 'weekly',
    priority: '0.95',
    schemaType: 'Service',
    schemaCategory: 'Web Development Services',
    startingPrice: 'Custom Quote by Page Scope',
    deliveryTime: 'Timeline Confirmed on Brief',
    highlights: [
      'Pre-rendered SEO HTML with fast Core Web Vitals optimization',
      'Direct WhatsApp click-to-chat, call tracking, and lead brief routing',
      'Custom React / TypeScript / Next.js architecture — no bloated templates',
      'LocalBusiness & FAQ Schema markup plus Google Search Console setup',
      'Free SSL, domain DNS configuration, and cloud hosting setup',
      'Responsive mobile-first layouts tested across Android, iOS & desktop',
    ],
    useCases: [
      'Clinics, Hospitals & Diagnostic Labs in Gomti Nagar, Hazratganj & Aliganj',
      'Restaurants, Bakeries & Hotels seeking commission-free direct inquiries',
      'Coaching Institutes, Schools & Ed-Tech Academies across Uttar Pradesh',
      'Builders, Real Estate Brokers, Law Chambers & Service Agencies',
    ],
    faqs: [
      {
        q: 'How is website development priced with Sidra Motion?',
        a: 'Pricing depends on page count, custom features (forms, catalogs, multilingual support), and integrations. Message +91 6306348371 on WhatsApp with your requirements for a clear written quote.',
      },
      {
        q: 'Do you build custom-coded websites instead of slow WordPress themes?',
        a: 'Yes. We engineer custom React, Next.js, and TypeScript websites with clean semantic HTML and pre-rendered SEO metadata so pages load fast and remain easy to maintain.',
      },
      {
        q: 'Will my Lucknow business website appear on Google Search & Maps?',
        a: 'Every build includes clean H1–H6 structure, canonical tags, XML sitemap, Schema.org LocalBusiness markup, and Google Search Console verification setup.',
      },
    ],
    relatedSlugs: [
      '/website-designer-lucknow',
      '/ecommerce-development-lucknow',
      '/digital-marketing',
    ],
    ctaTab: 'web',
    footerLabel: 'Website Development Company in Lucknow',
  },
  {
    slug: '/website-designer-lucknow',
    title: 'Best Website Designer & UI/UX Company in Lucknow | Sidra Motion',
    description:
      'Best website designer & UI/UX design company in Lucknow. High-converting business websites, mobile-first layouts & website redesigns. WhatsApp +91 6306348371.',
    h1: 'Website Designer & UI/UX Design Company in Lucknow',
    eyebrow: 'SIDRA MOTION • CUSTOM UI/UX & BRAND DESIGN LUCKNOW',
    intro:
      'Bespoke website design and UI/UX engineering tailored for Lucknow businesses — fast Core Web Vitals, conversion-focused landing pages, brand typography, and clean mobile experiences.',
    kind: 'lucknow-service',
    changefreq: 'weekly',
    priority: '0.9',
    schemaType: 'Service',
    schemaCategory: 'Website & UI/UX Design',
    startingPrice: 'Custom Design & Build Quote',
    deliveryTime: 'Timeline Confirmed on Brief',
    highlights: [
      'Bespoke brand-matched visual hierarchy, UI/UX prototyping & typography',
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
        q: 'What makes Sidra Motion the best website designing company in Lucknow for growing brands?',
        a: 'We combine senior UI/UX design, conversion copywriting, custom React engineering, and technical SEO under one studio led by Anwar Haider—no generic drag-and-drop templates.',
      },
      {
        q: 'Can you redesign my existing slow or outdated business website?',
        a: 'Yes. We audit your current URLs, preserve your Google rankings with 301 redirects, and upgrade both visual UI and Core Web Vitals within days.',
      },
    ],
    relatedSlugs: [
      '/website-development-company-lucknow',
      '/ecommerce-development-lucknow',
      '/digital-marketing',
    ],
    ctaTab: 'web',
    footerLabel: 'Website Designer in Lucknow',
  },
  {
    slug: '/software-company-lucknow',
    title: 'Software Development Company in Lucknow | ERP, POS & Seller Suite Pro',
    description:
      'Custom software development company in Lucknow: ERP, offline GST POS, Seller Suite Pro (Meesho/Amazon order & profit ERP), ClinicMate & 57 live demos. +91 6306348371.',
    h1: 'Custom Software Development Company in Lucknow',
    eyebrow: 'SIDRA MOTION • CUSTOM SOFTWARE, ERP & SELLER SUITE PRO LUCKNOW',
    intro:
      'Enterprise custom software, Seller Suite Pro e-commerce order & margin ERP, offline-first POS billing, and industry-ready management platforms engineered in Lucknow for Indian & global businesses.',
    kind: 'lucknow-service',
    changefreq: 'weekly',
    priority: '0.95',
    schemaType: 'SoftwareApplication',
    schemaCategory: 'BusinessApplication',
    startingPrice: 'Custom Scope Quote',
    deliveryTime: 'Timeline Confirmed by Module',
    highlights: [
      '57 interactive industry software prototypes ready for live walkthrough',
      'Seller Suite Pro: Meesho, Amazon & Flipkart order reconciliation, settlement, return/RTO loss & profit analytics',
      'Offline-capable billing counters with automatic cloud synchronization',
      'Thermal receipt printing (58mm/80mm), barcode scanning & WhatsApp bills',
      'Zero per-seat monthly SaaS lock-in with full business ownership options',
    ],
    useCases: [
      'Meesho, Amazon & Flipkart Online Sellers using Seller Suite Pro margin & return trackers',
      'Clinic Suite Pro & ClinicMate OPD Management for Doctors & Hospitals',
      'KarwanMate ERP for Hajj, Umrah & Ziyarat Tour Operators',
      'Retail POS for Mobile Shops, Jewellery, Garments & Supermarkets',
    ],
    faqs: [
      {
        q: 'What is Seller Suite Pro by Sidra Motion for Meesho and online marketplace sellers?',
        a: 'Seller Suite Pro helps e-commerce sellers selling on Meesho, Amazon, and Flipkart reconcile SKU-wise payments, track RTO/customer return losses, calculate true net profit, and sync warehouse stock in one dashboard.',
      },
      {
        q: 'Can I test a live demo before ordering custom software in Lucknow?',
        a: 'Yes! Explore 57 interactive industry demos right on our website or message +91 6306348371 on WhatsApp for a guided live walkthrough.',
      },
      {
        q: 'Does your software run without continuous internet?',
        a: 'Yes. Our billing and counter software modules work offline with local persistence and automatically sync backups when internet reconnects.',
      },
    ],
    relatedSlugs: [
      '/seller-suite-pro',
      '/erp-software-development-company-lucknow',
      '/crm-software-development-lucknow',
      '/pos-billing-software-lucknow',
      '/clinic-management-software-lucknow',
    ],
    ctaTab: 'demos',
    footerLabel: 'Software Company in Lucknow',
  },
  {
    slug: '/seller-suite-pro',
    title: 'Seller Suite Pro | Meesho, Amazon & Flipkart Profit & Order ERP',
    description:
      'Seller Suite Pro by Sidra Motion: Meesho, Amazon & Flipkart order reconciliation, RTO/return loss tracking, settlement & profit ERP. Call/WhatsApp +91 6306348371.',
    h1: 'Seller Suite Pro — E-Commerce Order, Settlement & Profit ERP',
    eyebrow: 'SIDRA MOTION • MEESHO, AMAZON & FLIPKART SELLER SOFTWARE',
    intro:
      'Dedicated marketplace seller ERP built for Indian Meesho, Amazon, and Flipkart sellers to reconcile payouts, track RTO & customer return losses, calculate true SKU-wise net profit, and monitor stock from one dashboard.',
    kind: 'lucknow-service',
    changefreq: 'weekly',
    priority: '0.95',
    schemaType: 'SoftwareApplication',
    schemaCategory: 'BusinessApplication',
    startingPrice: 'Custom Plan / One-Time Setup Quote',
    deliveryTime: 'Demo & Setup Confirmed on Call',
    highlights: [
      'SKU-wise net profit calculator after shipping, ads, commissions & returns',
      'Meesho, Amazon & Flipkart payment settlement & discrepancy reconciliation',
      'RTO vs. customer return loss tracking with courier claim visibility',
      'Centralized inventory, purchase cost tracking & GST-ready export reports',
      'Direct WhatsApp & phone support on +91 6306348371 from Lucknow team',
    ],
    useCases: [
      'Meesho suppliers & resellers tracking real margin per order',
      'Amazon & Flipkart sellers reconciling weekly payouts and return losses',
      'Multi-marketplace D2C & wholesale brands managing central stock',
    ],
    faqs: [
      {
        q: 'Which marketplaces does Seller Suite Pro support?',
        a: 'Seller Suite Pro is built for Indian online sellers operating on Meesho, Amazon, and Flipkart—consolidating orders, settlements, returns, RTO losses, and SKU margins in one place.',
      },
      {
        q: 'How can I request a live demo of Seller Suite Pro?',
        a: 'Call or WhatsApp +91 6306348371 directly to schedule a live walkthrough tailored to your marketplace order volume.',
      },
    ],
    relatedSlugs: [
      '/software-company-lucknow',
      '/ecommerce-development-lucknow',
      '/erp-software-development-company-lucknow',
      '/pos-billing-software-lucknow',
    ],
    ctaTab: 'demos',
    footerLabel: 'Seller Suite Pro (Meesho & Amazon ERP)',
  },
  {
    slug: '/crm-software-development-lucknow',
    title: 'CRM Software Development Lucknow | WhatsApp Lead CRM',
    description:
      'Custom CRM Software Development in Lucknow to manage leads, follow-ups, WhatsApp reminders, and sales pipelines without monthly per-seat fees.',
    h1: 'CRM Software Development in Lucknow',
    eyebrow: 'SIDRA MOTION • LEAD & WHATSAPP CRM LUCKNOW',
    intro:
      'Tailored CRM systems with lead tracking, automated follow-up reminders, PDF quotation generators, and one-click WhatsApp customer communication—without per-user monthly fees.',
    kind: 'lucknow-service',
    changefreq: 'weekly',
    priority: '0.9',
    schemaType: 'SoftwareApplication',
    schemaCategory: 'BusinessApplication',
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
    relatedSlugs: [
      '/software-company-lucknow',
      '/real-estate-software-lucknow',
      '/business-automation-lucknow',
    ],
    ctaTab: 'software',
    footerLabel: 'CRM Software Development in Lucknow',
  },
  {
    slug: '/business-automation-lucknow',
    title: 'Business Automation Company Lucknow | WhatsApp Workflows',
    description:
      'Leading Business Automation Company in Lucknow automating billing, WhatsApp alerts, inventory sync, and reporting workflows for SMEs. Call +91 6306348371.',
    h1: 'Business Automation Company in Lucknow',
    eyebrow: 'SIDRA MOTION • WORKFLOW & WHATSAPP AUTOMATION',
    intro:
      'Eliminate repetitive manual entry with automated invoicing, WhatsApp customer notifications, staff task dispatch, and real-time owner analytics dashboards.',
    kind: 'lucknow-service',
    changefreq: 'weekly',
    priority: '0.8',
    schemaType: 'Service',
    schemaCategory: 'Business Workflow Automation',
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
    relatedSlugs: [
      '/software-company-lucknow',
      '/crm-software-development-lucknow',
      '/erp-software-development-company-lucknow',
    ],
    ctaTab: 'solutions',
    footerLabel: 'Business Automation Company in Lucknow',
  },
  {
    slug: '/mobile-app-development-lucknow',
    title: 'Mobile App Development Lucknow | Android, iOS & PWA Apps',
    description:
      'Reliable Mobile App Development Company in Lucknow building Android, iOS, and installable Progressive Web Apps (PWA) for local businesses and enterprises.',
    h1: 'Mobile App Development Company in Lucknow',
    eyebrow: 'SIDRA MOTION • ANDROID, iOS & PWA ENGINEERING',
    intro:
      'Custom Android, iOS, and Progressive Web Apps engineered in Lucknow for sub-second speed, offline sync, push notifications, and seamless customer engagement.',
    kind: 'lucknow-service',
    changefreq: 'weekly',
    priority: '0.8',
    schemaType: 'Service',
    schemaCategory: 'Mobile Application Development',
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
    relatedSlugs: [
      '/website-development-company-lucknow',
      '/ecommerce-development-lucknow',
      '/video-drm-software-lucknow',
    ],
    ctaTab: 'web',
    footerLabel: 'Mobile App Development Company in Lucknow',
  },
  {
    slug: '/pos-billing-software-lucknow',
    title: 'POS Billing Software Lucknow | Offline GST Invoice & Barcode POS',
    description:
      'Fast offline POS billing & GST invoice software in Lucknow for retail shops, supermarkets & pharmacies. 58mm/80mm thermal print & barcode scan. +91 6306348371.',
    h1: 'POS Billing & GST Invoice Software in Lucknow',
    eyebrow: 'SIDRA MOTION • GST & OFFLINE COUNTER POS LUCKNOW',
    intro:
      'Offline-capable GST invoice POS billing, spot billing support, dual IMEI & barcode scanning, 58mm/80mm thermal receipt printing, and live stock alerts engineered for busy retail counters in Lucknow.',
    kind: 'lucknow-service',
    changefreq: 'weekly',
    priority: '0.85',
    schemaType: 'SoftwareApplication',
    schemaCategory: 'BusinessApplication',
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
    relatedSlugs: [
      '/kot-pos-spot-billing-software',
      '/software-company-lucknow',
      '/ecommerce-development-lucknow',
    ],
    ctaTab: 'software',
    footerLabel: 'POS Billing Software in Lucknow',
  },
  {
    slug: '/clinic-management-software-lucknow',
    title: 'Clinic Management Software Lucknow | ClinicMate OPD & Queue',
    description:
      'All-in-one Clinic Management Software & ClinicMate OPD suite in Lucknow: patient token queue, WhatsApp Rx, doctor & pharmacy billing. Demo: +91 6306348371.',
    h1: 'Clinic Management Software in Lucknow',
    eyebrow: 'SIDRA MOTION • CLINIC SUITE PRO & CLINICMATE OPD',
    intro:
      'Complete clinic management & OPD software in Lucknow connecting Receptionist Android App, Doctor Desktop with medicine & lab test lists, 1-click WhatsApp prescriptions, and live Pharmacy billing.',
    kind: 'lucknow-service',
    changefreq: 'weekly',
    priority: '0.9',
    schemaType: 'SoftwareApplication',
    schemaCategory: 'MedicalApplication',
    startingPrice: '₹14,999 / Year All-In-One',
    deliveryTime: '3 – 7 Days Onboarding',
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
        q: 'What is included in the ₹14,999/Year Clinic Management Software bundle?',
        a: 'You get all 4 connected platforms—Doctor Public Website, Receptionist Android App, Doctor Desktop Software, and Pharmacy Billing Software—plus 3 months FREE local SEO and 1 year FREE professional clinic email.',
      },
      {
        q: 'Does ClinicMate OPD send digital prescriptions on WhatsApp?',
        a: 'Yes. Clicking Send on Doctor Desktop formats a clean branded prescription with diagnosis, medicines, dosage, and lab tests for 1-click WhatsApp delivery and instant pharmacy sync.',
      },
      {
        q: 'Can reception, doctor, and medical store run live on clinic Wi-Fi?',
        a: 'Yes. Reception token intake, doctor consultation call alerts, and pharmacy billing synchronize in real time across clinic computers and Android devices.',
      },
    ],
    relatedSlugs: [
      '/software-company-lucknow',
      '/erp-software-development-company-lucknow',
      '/website-development-company-lucknow',
    ],
    ctaTab: 'clinic',
    footerLabel: 'Clinic Management Software in Lucknow',
  },
  {
    slug: '/ecommerce-development-lucknow',
    title: 'E-commerce Website Development Lucknow | Custom, Shopify & UPI Stores',
    description:
      'Launch a zero-commission e-commerce website or Shopify store in Lucknow with Razorpay/UPI, COD, live inventory & WhatsApp alerts. Demo: +91 6306348371.',
    h1: 'E-commerce Website & Store Development in Lucknow',
    eyebrow: 'SIDRA MOTION • ONLINE STORES, SHOPIFY & UPI CHECKOUT',
    intro:
      'Conversion-focused custom e-commerce websites, Shopify development services, and WooCommerce stores in Lucknow with Razorpay/UPI checkout, COD, live stock sync, and zero per-order commission.',
    kind: 'lucknow-service',
    changefreq: 'weekly',
    priority: '0.95',
    schemaType: 'Service',
    schemaCategory: 'E-Commerce Website Development',
    startingPrice: 'Custom Store Quote (0% Commission)',
    deliveryTime: '5 – 14 Days',
    highlights: [
      'Custom React storefronts plus Shopify & WooCommerce store development in Lucknow',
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
        a: 'Zero commission! Payments settle directly into your Razorpay/UPI bank account and you own your entire customer list.',
      },
      {
        q: 'Do you offer both custom e-commerce websites and Shopify development services in Lucknow?',
        a: 'Yes. We build custom-coded high-speed React e-commerce websites with no monthly platform lock-in as well as custom-themed Shopify stores tailored for Indian UPI and COD workflows.',
      },
      {
        q: 'Can my online store stock sync with my shop billing POS?',
        a: 'Yes. Our retail POS integration updates your online website inventory automatically when items sell in your physical store.',
      },
    ],
    relatedSlugs: [
      '/website-development-company-lucknow',
      '/website-designer-lucknow',
      '/pos-billing-software-lucknow',
      '/digital-marketing',
    ],
    ctaTab: 'web',
    footerLabel: 'E-commerce Website Development in Lucknow',
  },
  {
    slug: '/video-drm-software-lucknow',
    title: 'Affordable Video DRM Software in Lucknow | Encrypted Coaching LMS',
    description:
      'Affordable Video DRM Software in Lucknow for teachers & institutes: Widevine Multi-DRM, AES-256 encryption, screen-record block & watermark from ₹14,999. +91 6306348371.',
    h1: 'Affordable Video DRM Software in Lucknow',
    eyebrow: 'SIDRA MOTION • ONLINE VIDEO DRM & ANTI-PIRACY COACHING LMS',
    intro:
      'Protect paid online video lectures with Multi-DRM (Widevine & FairPlay), AES-256 encrypted HLS streaming, dynamic student watermarks, and OS-level screen-recording protection for Lucknow coaching centers & ed-tech creators.',
    kind: 'video-drm',
    changefreq: 'weekly',
    priority: '0.9',
    schemaType: 'SoftwareApplication',
    schemaCategory: 'EducationalApplication',
    startingPrice: '₹14,999 – ₹54,999+',
    deliveryTime: '3 – 10 Days',
    faqs: [
      {
        q: 'Why choose Sidra Motion as an affordable video DRM software in Lucknow?',
        a: 'Teachers and coaching institutes pay zero per-GB DRM markups and launch protected video streaming apps, Dynamic Watermarking, and screen-recording blocks starting at ₹14,999.',
      },
      {
        q: 'Does your Video DRM block Android, iOS, and Windows screen recording?',
        a: 'Yes. We enforce Android FLAG_SECURE, Windows display affinity blackouts, and Widevine/FairPlay hardware DRM so screen recorders capture only a black frame.',
      },
      {
        q: 'Can students log in from multiple devices and share paid accounts?',
        a: 'No. Concurrent stream limits and 1-device hardware binding restrict each enrolled student to their registered phone or laptop.',
      },
    ],
    relatedSlugs: [
      '/offline-encrypted-video-classes-lucknow',
      '/mobile-app-development-lucknow',
      '/software-company-lucknow',
    ],
    footerLabel: 'Affordable Video DRM Software in Lucknow',
  },
  {
    slug: '/offline-encrypted-video-classes-lucknow',
    title: 'Offline Encrypted Video Classes & Pendrive LMS Software | Lucknow',
    description:
      'Offline Encrypted Video Classes & Pendrive LMS software in Lucknow: play AES-256 encrypted lectures on Windows & Android without internet with 1-device lock. ₹14,999.',
    h1: 'Offline Encrypted Video Classes Software in Lucknow',
    eyebrow: 'SIDRA MOTION • PENDRIVE CLASSES & OFFLINE APP ENCRYPTION',
    intro:
      'Secure pendrive & offline encrypted video classes player for coaching centers in Lucknow & Uttar Pradesh: encrypt MP4 lectures with AES-256, bind 1 USB/PC/Android hardware key, and set batch expiry dates—working 100% without internet.',
    kind: 'video-drm',
    changefreq: 'weekly',
    priority: '0.9',
    schemaType: 'SoftwareApplication',
    schemaCategory: 'EducationalApplication',
    startingPrice: '₹14,999 (Offline Encrypted Player)',
    deliveryTime: '3 – 5 Days',
    faqs: [
      {
        q: 'How does pendrive classes software prevent raw MP4 video copying?',
        a: 'Your MP4 lectures are encrypted into a proprietary container that only opens inside your branded Windows or Android Offline Player using an encrypted hardware license key.',
      },
      {
        q: 'Do students need daily internet to watch offline encrypted classes?',
        a: 'No. Internet is required only once for license key activation; afterwards, students watch courses smoothly offline from pendrive, SD card, or local storage.',
      },
      {
        q: 'Can we set automatic course expiry dates and student phone watermarks offline?',
        a: 'Yes. Built-in tamper-resistant expiry checks and floating student phone/ID watermarks run continuously even without internet access.',
      },
    ],
    relatedSlugs: [
      '/video-drm-software-lucknow',
      '/software-company-lucknow',
      '/mobile-app-development-lucknow',
    ],
    footerLabel: 'Offline Encrypted Video Classes Software in Lucknow',
  },
  {
    slug: '/erp-software-development-company-lucknow',
    title: 'ERP Software Development Company Lucknow | Custom Multi-Branch ERP',
    description:
      'Top ERP Software Development Company in Lucknow: custom GST billing, multi-branch inventory, HR, factory & clinic ERP without per-seat fees. +91 6306348371.',
    h1: 'ERP Software Development Company in Lucknow',
    eyebrow: 'SIDRA MOTION • MULTI-BRANCH ENTERPRISE ERP LUCKNOW',
    intro:
      'Custom enterprise ERP software development for manufacturing, retail chains, healthcare hospitals, travel networks, and multi-branch businesses in Lucknow and worldwide.',
    kind: 'lucknow-service',
    changefreq: 'weekly',
    priority: '0.95',
    schemaType: 'SoftwareApplication',
    schemaCategory: 'BusinessApplication',
    startingPrice: '₹42,000 – ₹75,000+',
    deliveryTime: '7 – 21 Days',
    highlights: [
      'Central head-office inventory control & inter-branch stock transfers',
      'Purchase, vendor payables, Kharch Parcha & automated GST ledgers',
      'Role-based employee permissions, audit logs & live mobile owner view',
      'WhatsApp automated order, dispatch & payment balance alerts',
    ],
    useCases: [
      'Manufacturing, Flour/Oil Mills, RMC Plants & Printing Presses',
      'Multi-outlet restaurants, hotels & retail chains',
      'Healthcare hospitals, educational campuses & travel networks',
    ],
    faqs: [
      {
        q: 'Can Sidra Motion migrate our Excel sheets and old billing data into a new ERP?',
        a: 'Yes. We cleanly import your existing customer ledgers, SKU catalogs, and opening stock balances with zero operational downtime.',
      },
      {
        q: 'Why choose custom ERP development in Lucknow over costly subscription ERPs?',
        a: 'Custom ERP matches your exact workflow—GST challans, factory BOM, branch transfers, or WhatsApp alerts—with zero ongoing per-user licensing fees.',
      },
    ],
    relatedSlugs: [
      '/software-company-lucknow',
      '/crm-software-development-lucknow',
      '/pos-billing-software-lucknow',
    ],
    ctaTab: 'software',
    footerLabel: 'ERP Software Development Company in Lucknow',
  },
  {
    slug: '/hajj-umrah-software',
    title: 'Hajj & Umrah Software for Travel Agencies | KarwanMate ERP',
    description:
      'All-in-one Hajj & Umrah Software (KarwanMate ERP) for travel agencies: Zayreen CRM, passport & visa vault, Makkah-Madinah rooming & WhatsApp alerts. ₹14,999/Year.',
    h1: 'Hajj & Umrah Software, Agency Website & Mobile Manager App',
    eyebrow: 'COMPLETE HAJJ & UMRAH TRAVEL AGENCY DIGITAL SUITE',
    intro:
      'Dedicated Hajj and Umrah travel agency ERP software built for Indian tour operators and Kafila organizers to manage Zayreen bookings, passports, Makkah–Madinah hotel rooms, QR passes, A-to-Z expenses, and staff tasks.',
    kind: 'hajj-umrah',
    changefreq: 'weekly',
    priority: '0.9',
    schemaType: 'SoftwareApplication',
    schemaCategory: 'BusinessApplication',
    startingPrice: '₹14,999 / Year All-In-One',
    deliveryTime: '3 – 7 Days Onboarding',
    faqs: [
      {
        q: 'What does the ₹14,999/Year Hajj & Umrah Software bundle include?',
        a: 'You receive KarwanMate Admin ERP software, a custom animated Umrah & Hajj agency website, the Staff Mobile Manager App, 3 months free SEO, and an official domain email for 1 year.',
      },
      {
        q: 'Does KarwanMate manage Makkah-Madinah hotel room allocation and Zayreen balances?',
        a: 'Yes. Operators can assign Husband-Wife Suites, Family Rooms, Ladies/Gents sharing rooms, generate printable QR Zayreen passes, and send 1-click WhatsApp Baaki payment reminders.',
      },
      {
        q: 'Can our Maulana and tour caretakers use it from Saudi Arabia during Kafila travel?',
        a: 'Yes. Staff Mobile Manager App gives caretakers offline-ready passenger manifests, room charts, bus schedules, and Ziyarat itineraries synced with your Lucknow/India head office.',
      },
    ],
    relatedSlugs: [
      '/software-company-lucknow',
      '/crm-software-development-lucknow',
      '/website-development-company-lucknow',
    ],
    footerLabel: 'Hajj & Umrah Software',
  },
  {
    slug: '/video-production-lucknow',
    title: 'Corporate & Promotional Video Production House Lucknow | 4K Films',
    description:
      '4K corporate & promotional film production house in Lucknow. On-location brand shoots, commercials, walkthroughs & color grading. WhatsApp +91 6306348371.',
    h1: 'Corporate & Promotional Video Production House in Lucknow',
    eyebrow: 'SIDRA MOTION • 4K COMMERCIAL VIDEO PRODUCTION LUCKNOW',
    intro:
      'End-to-end 4K corporate film production, promotional brand commercials, architectural walkthrough shoots, and social video campaigns in Lucknow by Sidra Motion.',
    kind: 'lucknow-service',
    changefreq: 'weekly',
    priority: '0.9',
    schemaType: 'Service',
    schemaCategory: 'Commercial Video Production',
    startingPrice: 'Custom Shoot & Edit Quote',
    deliveryTime: 'Turnaround Confirmed on Brief',
    highlights: [
      'On-location 4K shooting in Lucknow with our production team (Syed Shuja & crew)',
      'Corporate brand films, showroom launches & promotional product commercials',
      'DaVinci Resolve color grading (Log-C, S-Log3, C-Log to Rec.709)',
      'Motion graphics, titles & audio mixing in Premiere Pro and After Effects',
      'Vertical Reels, YouTube edits, corporate explainers & multi-cam interviews',
    ],
    useCases: [
      'Corporate company profiles, factory & hospital overview films in Lucknow',
      'Showroom, Restaurant, Hotel & Real Estate walkthrough films',
      'Founder personal branding Reels & multi-cam podcasts',
    ],
    faqs: [
      {
        q: 'Do you produce corporate and promotional brand films on location in Lucknow?',
        a: 'Yes. Our camera and lighting crew shoots corporate profiles, factory walkthroughs, hospital/clinic films, and promotional commercials across Lucknow and Uttar Pradesh.',
      },
      {
        q: 'Do you also handle remote post-production if we already have footage?',
        a: 'Yes. Share your Google Drive, WeTransfer, or Frame.io footage for dedicated editing, motion graphics, and DaVinci Resolve color grading.',
      },
      {
        q: 'How do I get pricing for a commercial shoot or corporate film?',
        a: 'Share your shoot hours, location, and deliverable format on WhatsApp (+91 6306348371) to receive an itemized production quote.',
      },
    ],
    relatedSlugs: [
      '/video-editing-agency-lucknow',
      '/digital-marketing',
      '/ecommerce-development-lucknow',
    ],
    ctaTab: 'creative',
    footerLabel: 'Video Production House in Lucknow',
  },
  {
    slug: '/video-editing-agency-lucknow',
    title: 'Video Editing Company in Lucknow | Call +91 6306348371',
    description:
      'Video editing company & agency in Lucknow for Reels, Shorts, YouTube videos, podcasts & DaVinci color grading. Contact +91 6306348371 (Call/WhatsApp).',
    h1: 'Video Editing Company & Agency in Lucknow',
    eyebrow: 'SIDRA MOTION • VIDEO EDITING & POST-PRODUCTION LUCKNOW',
    intro:
      'Dedicated video editing company in Lucknow led by Anwar Haider & Ali Mazhar—editing high-retention Instagram Reels, YouTube videos, podcasts, and brand ads using Premiere Pro, After Effects, and DaVinci Resolve.',
    kind: 'video-editing',
    changefreq: 'weekly',
    priority: '0.95',
    schemaType: 'Service',
    schemaCategory: 'Video Editing Services',
    startingPrice: 'Custom Quote by Project / Reel Batch',
    deliveryTime: 'Confirmed Before Edit Starts',
    highlights: [
      'Instagram Reels & YouTube Shorts (9:16 cuts, kinetic subtitles & SFX)',
      'YouTube long-form edits, talking-head cuts & multi-cam podcasts',
      'DaVinci Resolve color correction & broadcast loudness cleanup',
      'Motion graphics, logo reveals, lower thirds & custom thumbnails',
    ],
    useCases: [
      'YouTube creators, educators & podcast channels',
      'Local brands, clinics, boutiques, restaurants & businesses running Reels',
      'Agencies & creators sending raw clips via Google Drive or WeTransfer',
    ],
    faqs: [
      {
        q: 'What makes Sidra Motion the best video editing company in Lucknow?',
        a: 'You work directly with an in-house Lucknow editing team using Premiere Pro, After Effects, and DaVinci Resolve for retention-paced Reels, YouTube storytelling, broadcast sound cleanup, and clean brand color grading.',
      },
      {
        q: 'What video editing formats and camera profiles do you work with?',
        a: 'We edit 9:16 Reels/Shorts, 16:9 YouTube masters, and Log camera profiles including Sony S-Log3, Canon C-Log, ProRes, and smartphone footage.',
      },
      {
        q: 'How can I see real samples before booking an edit?',
        a: 'Play our studio showreel right on this page or message +91 6306348371 on WhatsApp to request sample edits matching your niche.',
      },
      {
        q: 'Do you serve clients locally in Lucknow and remotely across India?',
        a: 'Yes. Lucknow creators and businesses can collaborate locally (Gomti Nagar, Hazratganj, Aliganj) or send raw footage via Google Drive, WeTransfer, or Frame.io from anywhere.',
      },
    ],
    relatedSlugs: [
      '/video-production-lucknow',
      '/digital-marketing',
      '/website-designer-lucknow',
    ],
    ctaTab: 'creative',
    footerLabel: 'Video Editing Agency in Lucknow',
  },
  {
    slug: '/kot-pos-spot-billing-software',
    title: 'POS GST Invoice, Spot Billing & Restaurant KOT Software | Sidra Motion',
    description:
      'Offline-ready POS machine GST invoice, spot billing & restaurant/cloud kitchen KOT software in Lucknow. 58mm/80mm thermal print & WhatsApp bills. +91 6306348371.',
    h1: 'POS Machine GST Invoice, Spot Billing & Restaurant KOT Software',
    eyebrow: 'SIDRA MOTION • RESTAURANT KOT, CLOUD KITCHEN & RETAIL SPOT BILLING',
    intro:
      'Zero-latency kitchen order ticket (KOT) software, cloud kitchen order punch, and offline-capable POS machine GST invoice spot billing engineered for restaurants, bakeries, and field counters in Lucknow.',
    kind: 'lucknow-service',
    changefreq: 'weekly',
    priority: '0.85',
    schemaType: 'SoftwareApplication',
    schemaCategory: 'BusinessApplication',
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
        q: 'Does this software support both thermal KOT printing and POS machine GST invoices?',
        a: 'Yes. It prints kitchen order tickets (KOT) under 1 second and generates compliant GST customer bills on standard 58mm/80mm thermal and Bluetooth spot billing printers.',
      },
    ],
    relatedSlugs: [
      '/pos-billing-software-lucknow',
      '/software-company-lucknow',
      '/ecommerce-development-lucknow',
    ],
    ctaTab: 'software',
    footerLabel: 'POS GST & Restaurant KOT Software',
  },
  {
    slug: '/real-estate-software-lucknow',
    title: 'Real Estate Software & Mobile CRM Lucknow | Plot & Builder ERP',
    description:
      'Real Estate Software & Mobile CRM in Lucknow for builders and property dealers: lead tracking, plot inventory matrix, installment alerts & WhatsApp follow-ups.',
    h1: 'Real Estate Software & Mobile CRM in Lucknow',
    eyebrow: 'SIDRA MOTION • BUILDER & PROPERTY DEALER CRM / ERP LUCKNOW',
    intro:
      'Custom real estate CRM and ERP software engineered in Lucknow to manage property leads, site visits, plot/unit inventory matrices, payment milestones, and automated WhatsApp reminders.',
    kind: 'lucknow-service',
    changefreq: 'weekly',
    priority: '0.9',
    schemaType: 'SoftwareApplication',
    schemaCategory: 'BusinessApplication',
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
    relatedSlugs: [
      '/crm-software-development-lucknow',
      '/software-company-lucknow',
      '/website-development-company-lucknow',
    ],
    ctaTab: 'solutions',
    footerLabel: 'Real Estate Software Company in Lucknow',
  },
  {
    slug: '/posters',
    title: 'Sidra Motion — Commercial Graphic Ad Posters Gallery',
    description:
      "Explore Sidra Motion's commercial graphic design and social media ad poster gallery for businesses in Lucknow and worldwide.",
    h1: 'Sidra Motion Ad Posters',
    eyebrow: 'PROFESSIONAL GRAPHIC DESIGN SUITE',
    intro:
      'Graphic ad posters and rate cards ready for Instagram, Facebook, and WhatsApp Status.',
    kind: 'posters',
    noindex: true,
    changefreq: 'monthly',
    priority: '0.3',
    footerLabel: 'Graphic Ad Posters',
  },
];

export const SEO_PAGE_MAP = new Map<string, SeoPageConfig>(
  SEO_PAGES.map((p) => [p.slug, p])
);

export function getViewForSeoPage(page: SeoPageConfig):
  | 'home'
  | 'digital-marketing'
  | 'video-editing'
  | 'hajj'
  | 'video-drm'
  | 'clinic'
  | 'posters'
  | 'lucknow-seo' {
  if (page.kind === 'home') return 'home';
  if (page.kind === 'digital-marketing') return 'digital-marketing';
  if (page.kind === 'video-editing') return 'video-editing';
  if (page.kind === 'hajj-umrah') return 'hajj';
  if (page.kind === 'video-drm') return 'video-drm';
  if (page.kind === 'posters') return 'posters';
  if (page.slug === '/clinic-management-software-lucknow') return 'clinic';
  return 'lucknow-seo';
}

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\.html$/i, '').replace(/\/+$/, '');
  if (cleaned === '/posters') return '/posters';
  if (cleaned === '/hajj-umrah-tours') return '/hajj-umrah-software';
  return cleaned || '/';
}
