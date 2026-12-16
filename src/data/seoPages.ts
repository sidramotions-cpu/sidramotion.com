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
    title: 'Sidra Motion | Video Editing & Software Studio Lucknow',
    description:
      'Video editing for Reels, YouTube & ads plus custom software & websites in Lucknow. Real showreel & direct WhatsApp quote: +91 6306348371.',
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
      'Custom React & Next.js business websites in Lucknow with responsive layout, WhatsApp lead routing & local SEO setup. Message +91 6306348371.',
    h1: 'Website Development Company in Lucknow',
    eyebrow: 'SIDRA MOTION • SERVING LUCKNOW, UTTAR PRADESH & GLOBAL',
    intro:
      'High-speed, mobile-first React & Next.js websites engineered in Lucknow with clean semantic HTML, WhatsApp lead routing, and technical local SEO.',
    kind: 'lucknow-service',
    changefreq: 'weekly',
    priority: '0.9',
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
    ctaTab: 'web',
    footerLabel: 'Website Development Company in Lucknow',
  },
  {
    slug: '/website-designer-lucknow',
    title: 'Website Designer in Lucknow | Custom UI/UX & Responsive',
    description:
      'Looking for a website designer in Lucknow? Mobile-ready business websites, landing pages & redesigns built with clean code. WhatsApp +91 6306348371.',
    h1: 'Website Designer in Lucknow',
    eyebrow: 'SIDRA MOTION • CUSTOM UI/UX & BRAND DESIGN LUCKNOW',
    intro:
      'Custom UI/UX website design tailored for Lucknow businesses — fast loading, conversion-focused layouts, dark & light brand systems, and clean mobile experience.',
    kind: 'lucknow-service',
    changefreq: 'weekly',
    priority: '0.9',
    startingPrice: 'Custom Design & Build Quote',
    deliveryTime: 'Timeline Confirmed on Brief',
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
    title: 'Software Company in Lucknow | Custom ERP & POS Software',
    description:
      'Custom ERP, CRM, billing POS, clinic & Hajj/Umrah software in Lucknow with 57 interactive demos ready to test. WhatsApp +91 6306348371.',
    h1: 'Software Company in Lucknow',
    eyebrow: 'SIDRA MOTION • CUSTOM SOFTWARE ENGINEERING LUCKNOW',
    intro:
      'Enterprise-grade custom software, offline-first POS billing, and industry-ready ERP systems engineered in Lucknow for Indian & global businesses.',
    kind: 'lucknow-service',
    changefreq: 'weekly',
    priority: '0.9',
    startingPrice: 'Custom Scope Quote',
    deliveryTime: 'Timeline Confirmed by Module',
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
        a: 'Yes! Explore 57 interactive industry demos right on our website or message +91 6306348371 on WhatsApp for a guided live walkthrough.',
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
    title: 'POS Billing Software Lucknow | Offline GST Retail POS',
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
    title: 'ClinicMate OPD & Clinic Software Lucknow | Sidra Motion',
    description:
      'ClinicMate OPD software in Lucknow with patient token queue, doctor desktop, pharmacy billing & WhatsApp Rx. Book live demo: +91 6306348371.',
    h1: 'Clinic Management Software in Lucknow',
    eyebrow: 'SIDRA MOTION • CLINIC SUITE PRO & CLINICMATE',
    intro:
      'Complete OPD & clinic management suite with Receptionist Android App, Doctor Desktop with medicine & lab test lists, WhatsApp prescriptions, and live Pharmacy billing.',
    kind: 'lucknow-service',
    changefreq: 'weekly',
    priority: '0.8',
    startingPrice: 'Custom Clinic Plan Quote',
    deliveryTime: 'Timeline Confirmed on Demo',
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
    title: 'E-commerce Website Development Lucknow | UPI & Store',
    description:
      'Launch an online store in Lucknow with Razorpay/UPI checkout, COD, live stock & WhatsApp order alerts. Request store demo: +91 6306348371.',
    h1: 'E-commerce Website Development in Lucknow',
    eyebrow: 'SIDRA MOTION • ONLINE STORES & UPI CHECKOUT',
    intro:
      'Custom online storefronts for retail shops, boutiques, bakeries, and wholesalers in Lucknow with instant UPI, Razorpay checkout, and automated WhatsApp order alerts.',
    kind: 'lucknow-service',
    changefreq: 'weekly',
    priority: '0.8',
    startingPrice: 'Custom Store Quote',
    deliveryTime: 'Timeline Confirmed on Scope',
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
    title: 'Affordable Video DRM Software Lucknow | Encrypted LMS',
    description:
      'Top Video DRM Software in Lucknow for teachers & coaching institutes. Protect courses with Widevine, AES-256 encryption, screen-record block & watermark.',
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
    title: 'Offline Encrypted Video Classes & Pendrive LMS Lucknow',
    description:
      'Offline Encrypted Video Classes & Pendrive LMS Software in Lucknow for coaching centers. Secure Android & Windows lectures with AES-256 & 1-device lock.',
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
    title: 'ERP Software Development Company Lucknow | Custom ERP',
    description:
      'ERP Software Development Company in Lucknow for India & global clients. Custom GST billing, inventory, CRM, HR & clinic ERP. WhatsApp +91 6306348371.',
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
      'Hajj & Umrah Software for travel agencies: pilgrim CRM, visa & passport tracking, package billing, hotel allocation & WhatsApp updates. ₹14,999/Year.',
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
    title: 'Video Production House in Lucknow | Ads & 4K Films',
    description:
      '4K commercial video shoots, brand films, reels & corporate video production in Lucknow. Direct team shoot & post-production quote: +91 6306348371.',
    h1: 'Video Production House in Lucknow',
    eyebrow: 'SIDRA MOTION • 4K COMMERCIAL VIDEO PRODUCTION LUCKNOW',
    intro:
      'End-to-end 4K corporate film production, promotional brand commercials, walkthrough shoots, and social media video production in Lucknow by Sidra Motion.',
    kind: 'lucknow-service',
    changefreq: 'weekly',
    priority: '0.9',
    startingPrice: 'Custom Shoot & Edit Quote',
    deliveryTime: 'Turnaround Confirmed on Brief',
    highlights: [
      'On-location shooting in Lucknow with our production team (Syed Shuja & crew)',
      'DaVinci Resolve color grading (Log-C, S-Log3, C-Log to Rec.709)',
      'Motion graphics, titles & audio mixing in Premiere Pro and After Effects',
      'Vertical Reels, YouTube edits, corporate explainers & brand films',
    ],
    useCases: [
      'Showroom, Restaurant, Hotel & Business launch films in Lucknow',
      'Founder personal branding Reels & multi-cam podcasts',
      'Product showcase shoots & promotional social video ads',
    ],
    faqs: [
      {
        q: 'Do you handle both on-location shoots in Lucknow and remote video editing?',
        a: 'Yes. Our crew shoots on-location in Lucknow and nearby cities, and we also edit raw footage shared via Google Drive or WeTransfer for remote clients.',
      },
      {
        q: 'How do I get pricing for a commercial shoot or brand video?',
        a: 'Share your shoot hours, location, and deliverable format on WhatsApp (+91 6306348371) to receive an itemized production quote.',
      },
    ],
    ctaTab: 'creative',
    footerLabel: 'Video Production House in Lucknow',
  },
  {
    slug: '/video-editing-agency-lucknow',
    title: 'Video Editing Agency & Company in Lucknow | Sidra Motion',
    description:
      'Looking for a video editing company in Lucknow? Reels, YouTube edits, color grading & motion graphics. Watch showreel & WhatsApp +91 6306348371.',
    h1: 'Video Editing Agency & Services in Lucknow',
    eyebrow: 'SIDRA MOTION • VIDEO EDITING & POST-PRODUCTION LUCKNOW',
    intro:
      'Focused post-production studio in Lucknow led by Anwar Haider & Ali Mazhar—editing Instagram Reels, YouTube videos, podcasts, and brand ads with DaVinci Resolve, Premiere Pro & After Effects.',
    kind: 'video-editing',
    changefreq: 'weekly',
    priority: '0.95',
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
        q: 'What video editing formats and workflows do you work with?',
        a: 'We edit Premiere Pro, After Effects, and DaVinci Resolve projects across 9:16 Reels/Shorts, 16:9 YouTube masters, and Log camera profiles (Sony S-Log, Canon C-Log, ProRes, and mobile clips).',
      },
      {
        q: 'How can I see real samples before booking an edit?',
        a: 'You can play our studio showreel right on this page or message +91 6306348371 on WhatsApp to request sample edits matching your niche.',
      },
      {
        q: 'How do I send raw footage and get pricing?',
        a: 'Share your Google Drive, WeTransfer, or Frame.io link along with video length and edit style on WhatsApp (+91 6306348371) for an exact quote and turnaround schedule.',
      },
    ],
    ctaTab: 'creative',
    footerLabel: 'Video Editing Agency in Lucknow',
  },
  {
    slug: '/kot-pos-spot-billing-software',
    title: 'POS GST Invoice, Spot Billing & KOT Software | Sidra Motion',
    description:
      'Offline-ready POS GST invoice, spot billing & restaurant/cloud kitchen KOT software in Lucknow. 58mm/80mm thermal print & WhatsApp bills. +91 6306348371.',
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
    title: 'Real Estate Software & Mobile CRM Lucknow | Sidra Motion',
    description:
      'Real Estate Software & Mobile CRM in Lucknow for builders and brokers: lead tracking, plot inventory, installment schedules, and WhatsApp follow-ups.',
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

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\.html$/i, '').replace(/\/+$/, '');
  if (cleaned === '/posters') return '/posters';
  if (cleaned === '/hajj-umrah-tours') return '/hajj-umrah-software';
  return cleaned || '/';
}
