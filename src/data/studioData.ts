export interface SolutionItem {
  id: string;
  name: string;
  category: string;
  image: string;
  tagline: string;
  summary: string;
  tags: string[];
  softwareTitle: string;
  softwareFeatures: string[];
  webTitle: string;
  webFeatures: string[];
  benefits: string[];
  ctaText: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  duration: string;
  client: string;
  year: string;
  description: string;
  highlights: string[];
  thumbnail: string;
  videoUrl: string;
}

export interface TeamMember {
  name: string;
  role: string;
  badge?: string;
  image: string;
  bio: string;
  focus: string[];
  stack?: string[];
  isFounder?: boolean;
}

export interface PillarItem {
  number: string;
  title: string;
  description: string;
  icon: string;
}

export interface FaqItem {
  number: string;
  category: 'business' | 'video' | 'web' | 'software' | 'pricing' | 'general';
  badge: string;
  question: string;
  answer: string;
}

export const HERO_STATS = [
  { value: '50+', label: 'Business Software Demos', sub: 'Interactive live systems', accent: 'text-amber-400' },
  { value: '200+', label: 'Client Video Projects', sub: 'Commercials, reels & ads', accent: 'text-orange-400' },
  { value: '45+', label: 'Web & Android Apps', sub: 'Enterprise grade code', accent: 'text-cyan-400' },
  { value: '99%', label: 'Client Retention Rate', sub: 'Reliable ongoing support', accent: 'text-emerald-400' },
];

export const VERIFIED_DIRECTORIES = [
  { short: 'G', name: 'Google Business Profile', sub: 'Verified on Maps' },
  { short: 'IM', name: 'IndiaMART', sub: 'B2B Verified Seller' },
  { short: 'Jd', name: 'Justdial', sub: 'Local Directory' },
  { short: 'S', name: 'Sulekha', sub: 'Service Partner' },
  { short: 'cb', name: 'Crunchbase', sub: 'Company Profile' },
  { short: 'C', name: 'Clutch', sub: 'B2B Agency' },
  { short: 'GF', name: 'GoodFirms', sub: 'Software & Web' },
  { short: 'in', name: 'LinkedIn', sub: 'Company Page' },
  { short: 'IG', name: 'Instagram', sub: '@sidramotion' },
  { short: 'YT', name: 'YouTube', sub: '@sidramotion' },
  { short: 'f', name: 'Facebook', sub: 'Official Page' },
  { short: 'X', name: 'X (Twitter)', sub: '@sidramotion' },
];

export const STUDIO_FOLDERS = [
  {
    code: 'FOLDER 01',
    badge: '50+ Ready Protos',
    title: '50+ Industry Demos',
    description: 'Meal Factory, Hospital, Dental Clinic, Bakery, Garments, Mobile Shop, Cafe, Real Estate & 50+ Ready Interactive Prototypes.',
    tags: ['Healthcare & Labs', 'Retail POS & Barcodes', 'Food & Cloud Kitchens', 'Education & Coaching ERP'],
    metric: '50+ Verified Protos',
    cta: 'Explore Demos Library',
    targetTab: 'demos',
  },
  {
    code: 'FOLDER 02',
    badge: '10 Core Packages',
    title: 'Business Solutions Hub',
    description: 'Tailor-made software packages, clinic queue managers, retail billing counters & custom business workflows.',
    tags: ['ClinicMate Healthcare', 'KarwanMate Hajj/Umrah', 'Mobile Retail POS', 'Law Chamber Portal'],
    metric: '10 Enterprise Solutions',
    cta: 'View All Solutions',
    targetTab: 'solutions',
  },
  {
    code: 'FOLDER 03',
    badge: '4K Cinema Studio',
    title: 'Creative & Video Production',
    description: 'High-retention YouTube editing, viral Instagram reels, commercial ads, motion graphics & cinematic color grading.',
    tags: ['DaVinci Color Grade', 'Viral Retention Pacing', 'Soundscapes & Foley', '3D Motion Graphics'],
    metric: '200+ Videos Edited',
    cta: 'Enter Video Studio',
    targetTab: 'creative',
  },
  {
    code: 'FOLDER 04',
    badge: 'Next.js & React',
    title: 'Website Development',
    description: 'High-performance React websites, corporate portals, e-commerce storefronts & custom web applications.',
    tags: ['Lighthouse 95+ Score', 'Instant WhatsApp Sync', 'Custom CMS Dashboards', 'Technical Local SEO'],
    metric: '48hr Fast Track Delivery',
    cta: 'Explore Web Dev',
    targetTab: 'web',
  },
  {
    code: 'FOLDER 05',
    badge: 'GST & Inventory',
    title: 'Software & Counter POS',
    description: 'Custom ERP systems, barcode billing, GST invoicing, multi-counter sync & profit reporting.',
    tags: ['Barcode Thermal Print', 'Real-time Stock Alerts', 'WhatsApp Invoicing', 'Offline Cash Registers'],
    metric: 'Zero Monthly Royalties',
    cta: 'Explore Software & POS',
    targetTab: 'software',
  },
  {
    code: 'FOLDER 06',
    badge: 'iOS & Android',
    title: 'Mobile App Development',
    description: 'Native iOS & Android mobile applications, cross-platform Flutter/React Native solutions & store deployment.',
    tags: ['Push Notifications', 'Payment Gateways', 'Customer Loyalty Points', 'Offline Sync Storage'],
    metric: 'Google Play & App Store',
    cta: 'Explore Mobile Apps',
    targetTab: 'web',
  },
  {
    code: 'FOLDER 07',
    badge: 'Real Client Proof',
    title: 'Portfolio & Case Studies',
    description: 'Real-world client films, software case studies, interactive UI mockups & business success stories.',
    tags: ['Udaipur Royal Wedding', 'Cyberpunk Streetwear Reel', 'ClinicMate ERP Case Study', 'Bakery Storefront App'],
    metric: '12 Featured Projects',
    cta: 'Browse Showcase',
    targetTab: 'portfolio',
  },
];

export const SOLUTIONS_DATA: SolutionItem[] = [
  {
    id: 'mobile-shop',
    name: 'Mobile Shop Business Solution',
    category: 'Retail & Service',
    image: '/images/solutions/mobile-shop.jpg',
    tagline: 'One complete digital system for your mobile shop — from sales and inventory to repairs, customers and online selling.',
    summary: 'Eliminate manual paper registers, untracked IMEI numbers, and forgotten repair statuses. Get a unified POS software and modern e-commerce storefront tailored exclusively for smartphone retailers.',
    tags: ['#IMEI Tracking', '#Repair Desk', '#Online Store', '#WhatsApp Alerts'],
    softwareTitle: 'Mobile Shop Management Software',
    softwareFeatures: [
      'Sales & Billing (Cash / UPI / Card / Credit / Split Pay)',
      'Purchase & Supplier Management with automated tax calculation',
      'Inventory & Stock Management across phones and accessories',
      'Dual IMEI & Serial Number Tracking with instant search',
      'Mobile Repair / Service Management & Job Card Tracking',
      'Customer Management & Complete Lifetime Purchase History',
      'Staff Accounts, Commissions & Multi-Counter Roles',
      'Daily Revenue, Profit Margin & GST Compliance Reports',
    ],
    webTitle: 'Mobile Shop E-Commerce & Showcase Storefront',
    webFeatures: [
      'Smartphone & Accessory Catalog with Specs & Variants',
      'Live Repair Job Card Status & Tracking for Customers',
      'Promotional Banners, Festive Offers & Discount Coupons',
      'Physical Shop Location, Directions & Interactive Google Maps',
      'One-Tap WhatsApp & Direct Calling Buttons on Every Product',
      'SEO Friendly Architecture for Local "Mobile Shop Near Me" Ranking',
      'Secure Cloud Hosting, Free SSL & Easy-to-Use Admin Panel',
    ],
    benefits: [
      'Custom Business Branding (Logo, Letterhead & Digital Assets)',
      'Domain & Cloud Hosting Setup Included with Zero Hassle',
      'Hands-On Staff Training Sessions (Remote or On-Site)',
      'Automated WhatsApp & Email Customer Receipts',
      'Encrypted Daily Cloud Backups & Zero Data Loss Guarantee',
    ],
    ctaText: 'Discuss Your Mobile Shop',
  },
  {
    id: 'laundry',
    name: 'Complete Laundry Business Solution',
    category: 'Services & Operations',
    image: '/images/solutions/laundry.jpg',
    tagline: 'One unified system for counter drop-offs, doorstep pickup requests, garment tag tracking, and online laundry bookings.',
    summary: 'Say goodbye to missing garments and messy paper chits. Connect your physical laundry counter with driver pickup routes and a client-facing booking portal.',
    tags: ['#Token Tracking', '#Doorstep Pickup', '#Multi-Branch', '#Service Sync'],
    softwareTitle: 'Laundry Management Software',
    softwareFeatures: [
      'Comprehensive Order Management (Walk-in Orders & Doorstep Pickups)',
      'Delivery Management & Driver Route Coordination',
      'Customer Profiles, Lifetime Wash History & Preference Notes',
      'Service Breakdown: Wash & Fold, Dry Cleaning, Steam Iron, Ironing Only',
      'Custom Rate Lists, Express Turnaround Fees & Prepaid Value Packages',
      'Garment Barcode / Water-Resistant Thermal Token Printing',
      'Flexible Billing: Cash, UPI, Card, Prepaid Wallet & Monthly Credit Ledger',
      'Automated SMS & WhatsApp Ready-for-Delivery Alerts',
    ],
    webTitle: 'Laundry Booking & Customer Web Portal',
    webFeatures: [
      'Clear Service Catalog with Wash & Dry Clean Descriptions',
      'Instant Online Booking for Doorstep Laundry Pickup',
      'Customer Registration & Past Order History Dashboard',
      'Online Payments via UPI / Cards & Cash on Delivery (COD)',
      'Live Order Tracking from Collection to Washing to Delivery',
      'Promotional Banners, First-Order Discounts & Subscription Packages',
    ],
    benefits: [
      'Waterproof thermal barcode tag generation per garment',
      'Multi-Branch Support with Granular User Roles & Permissions',
      'Zero missing garment disputes with stage-by-stage tracking',
    ],
    ctaText: 'Discuss Your Laundry System',
  },
  {
    id: 'advocate',
    name: 'Advocate Management Solution',
    category: 'Legal Technology',
    image: '/images/solutions/advocate.jpg',
    tagline: 'Organized legal practice management — track cases, court hearings, confidential documents, and client consultations in one secure system.',
    summary: 'A dedicated practice management and web platform engineered for legal practitioners, advocates, and law firms. (Technology and practice management platform only; does not provide legal advice).',
    tags: ['#Case Diary', '#Hearing Alerts', '#Document Vault', '#Client Portal'],
    softwareTitle: 'Advocate Practice Management Software',
    softwareFeatures: [
      'Client Directory with Detailed Contact, KYC & Case References',
      'Comprehensive Case Management (Civil, Criminal, Family, Corporate, Tax)',
      'Hearing Tracking with Court Number, Judge & Stage Updates',
      'Automated Hearing Reminders & Daily Cause List Sync Alerts',
      'Secure Digital Document Management (PDF, Word, Scanned Evidences)',
      'Task Management, Associate Assignments & Filing To-Do Lists',
      'Fee Tracking, Retainers, Stage-wise Billing & Payment Receipts',
      'Multi-User Access for Junior Associates, Stenographers & Clerks',
    ],
    webTitle: 'Law Firm & Advocate Web Presence',
    webFeatures: [
      'Distinguished, Ethical Advocate Profile & Practice Areas',
      'Consultation Booking Form with Automated Calendar Sync',
      'Encrypted Client Case Status Updates Portal',
      'Court Location References & Chamber Directions',
    ],
    benefits: [
      'Encrypted Cloud Backups & Granular Access Permission Controls',
      'Digital Case Diary & Hearing Chronology Notes',
      'Zero missed court dates with automated morning WhatsApp alerts',
    ],
    ctaText: 'Discuss Law Chamber System',
  },
  {
    id: 'hotel',
    name: 'Hotel Business Solution',
    category: 'Hospitality',
    image: '/images/solutions/hotel.jpg',
    tagline: 'Automate your hotel operations — room inventory, front desk check-in/out, housekeeping, restaurant POS, and zero-commission direct guest booking.',
    summary: 'Eliminate high OTA commissions and streamline guest experiences from pre-arrival to express checkout with an integrated property management system and direct booking website.',
    tags: ['#Room Grid', '#Direct Booking', '#Housekeeping', '#Restaurant POS'],
    softwareTitle: 'Hotel Property Management Software (PMS)',
    softwareFeatures: [
      'Visual Room Grid with Multiple Room Types (Deluxe, Executive, Suite)',
      'Front-Desk Reservations, Fast Check-In & Express Check-Out',
      'Guest Profiles, ID Proof / Aadhaar Scanning & Stay History',
      'Real-Time Housekeeping & Room Cleanliness Status (Clean/Dirty/Maintenance)',
      'Seasonal Rates & Dynamic Weekend Pricing Management',
      'Unified Folio Billing (Room Charges + Room Service + Laundry + F&B)',
      'Integrated Restaurant & Banquet F&B Billing',
      'Daily Operational Reports, Monthly P&L and GST Filing Logs',
    ],
    webTitle: 'Direct Hotel Booking & Experience Website',
    webFeatures: [
      'Immersive Room Showcase with 4K Photos & Amenity Highlights',
      'Zero-Commission Direct Room Booking Engine with UPI / Card Checkout',
      'Banquet & Conference Inquiry Forms with Instant WhatsApp Routing',
      'Local Sightseeing Guide & Google Maps Location Pin',
    ],
    benefits: [
      'Save 15–25% on OTA commissions via direct bookings',
      'Multi-Property & Multi-Branch Support from a Single Master Account',
      'Role-based access for Front Desk, Housekeeping, Manager & Owner',
    ],
    ctaText: 'Discuss Hotel PMS',
  },
  {
    id: 'restaurant',
    name: 'Restaurant Business Solution',
    category: 'Food & Beverage',
    image: '/images/solutions/restaurant.jpg',
    tagline: 'Counter POS, kitchen order tickets (KOT), recipe ingredient tracking, table reservations, and zero-commission direct online delivery.',
    summary: 'Take back control of your food margins. Power your dining room with lightning-fast KOT billing and launch a mouthwatering direct ordering website.',
    tags: ['#KOT Kitchen Display', '#Direct Delivery', '#Table Reservation', '#Recipe Stock'],
    softwareTitle: 'Restaurant POS & Kitchen Management Software',
    softwareFeatures: [
      'Dynamic Menu Engineering (Food, Beverages, Combos, Modifiers & Add-ons)',
      'Interactive Table Management with Floor Plan Layout',
      'Channel Segregation: Dine-In, Takeaway, Home Delivery & Aggregator Orders',
      'Instant Kitchen Order Ticket (KOT) Printing & Kitchen Display System (KDS)',
      'Rapid Counter POS Billing with Bill Splitting & Custom Discounts',
      'Payment Reconciliation: Cash, UPI, Cards, Swiggy / Zomato Portals',
      'Recipe & Raw Ingredient Stock Auto-Deduction on Every Dish Sold',
      'Daily Sales Breakdown, Top Dishes Report & GST Compliant Invoices',
    ],
    webTitle: 'Online Food Ordering & Table Reservation Website',
    webFeatures: [
      'Mouth-Watering Interactive Digital Food Menu with HD Images',
      'Direct Online Takeaway & Home Delivery Checkout (Zero Aggregator Fees)',
      'QR Code Table Ordering & Live Table Reservation Form',
      'Automated WhatsApp Order Status & Chef Preparation Updates',
    ],
    benefits: [
      'Keep 100% of your food margin on direct orders',
      'Multi-Outlet & Multi-Franchise Central Management',
      'Thermal KOT & Bill Printing in under 1 second',
    ],
    ctaText: 'Discuss Restaurant POS',
  },
  {
    id: 'bakery',
    name: 'Bakery Business Solution',
    category: 'Retail Bakery',
    image: '/images/solutions/bakery.jpg',
    tagline: 'Unify retail counter billing, fresh batch stock tracking, custom cake pre-orders, and a branded online cake shop.',
    summary: 'Manage everything from daily biscuit and pastry counter sales to intricate personalized birthday cake orders with automated reminders and online checkout.',
    tags: ['#Custom Cake Orders', '#Batch Expiry', '#Fast POS', '#Online Cake Store'],
    softwareTitle: 'Bakery POS & Stock Control Software',
    softwareFeatures: [
      'Product Category Management (Cakes, Biscuits, Dalmut, Namkeen, Pastries, Bread, Cookies)',
      'Weight & Unit-Based Fast Barcode / Touch Counter Billing',
      'Custom Pre-Order Cake Booking (Flavor, Weight, Custom Photo, Message on Cake)',
      'Fresh Batch Stock Management & Perishable Expiry Date Monitoring',
      'Raw Material (Flour, Butter, Sugar, Essence) Purchase & Vendor Ledger',
      'Customer Ledger & Advance Booking Deposit Reconciliation',
      'Instant Thermal Receipt & PDF Bill Printing',
      'Daily Revenue, Top-Selling Bakery Items & Low Stock Alerts',
    ],
    webTitle: 'Bakery E-Commerce & Cake Ordering Store',
    webFeatures: [
      'Vibrant Showcase of Cakes, Breads, Pastries, Dalmut & Savories',
      'Custom Cake Builder (Select Size, Flavor, Photo Inscription & Delivery Slot)',
      'Add to Cart, Wishlist & Express One-Page Checkout Flow',
      'Integrated Payment Gateway (UPI, Cards, Net Banking, COD)',
    ],
    benefits: [
      'Automated pickup & delivery reminders for custom pre-order cakes',
      'Wastage, Return & Order Cancellation Audit Logs',
      'Staff User Accounts & Shift Handover Reports',
    ],
    ctaText: 'Discuss Bakery Solution',
  },
  {
    id: 'clinic',
    name: 'Clinic & Hospital Healthcare Solution',
    category: 'Healthcare',
    image: '/images/solutions/clinic.jpg',
    tagline: 'Modern healthcare technology — patient records, appointment scheduling, doctor dashboard, digital prescriptions, and online patient booking.',
    summary: 'Streamline clinic OPD operations, digitize paper patient files into searchable records, and allow patients to schedule appointments seamlessly online.',
    tags: ['#Doctor Dashboard', '#Digital Rx', '#Patient EHR', '#Appointment Booking'],
    softwareTitle: 'Clinic Management & Electronic Health Records (EHR)',
    softwareFeatures: [
      'Patient Registration, Medical History & Confidential Document Vault',
      'Interactive Appointment Scheduler & Doctor Timetable Management',
      'Doctor Dashboard with Chief Complaints, Vitals & Diagnosis',
      'Quick Digital Prescription Generator (Medicines, Dosage, Tests)',
      'Clinic OPD / IPD Billing, Consultation Invoices & Receipts',
      'Lab Test Tracking & Diagnostic Report Attachment',
      'Automated SMS & WhatsApp Appointment Reminders to Patients',
      'Daily Footfall, Revenue Analytics & Follow-Up Patient Lists',
    ],
    webTitle: 'Clinic Web Portal & Patient Booking Engine',
    webFeatures: [
      'Doctor Profiles, Specialities, Qualifications & Timings',
      '24/7 Patient Online Appointment Slot Booking',
      'Treatment Services & Health Package Information',
      'Patient Testimonials & Clinic Hygiene Standards',
      'Clinic Location Map & Direct Emergency Contact Dialers',
    ],
    benefits: [
      'Data Privacy & Confidentiality Compliant Architecture',
      'Digital Prescription Printer Integration Guidance',
      'Substantial Reduction in No-Shows via WhatsApp Reminders',
    ],
    ctaText: 'Digitize Healthcare Practice',
  },
  {
    id: 'real-estate',
    name: 'Real Estate Business Solution',
    category: 'Real Estate',
    image: '/images/solutions/real-estate.jpg',
    tagline: 'High-impact property showcase portals, lead CRM, site visit schedules, and virtual video walkthroughs.',
    summary: 'Transform property marketing for builders and brokers. Capture high-intent buyer leads, schedule site visits, and showcase developments with cinematic polish.',
    tags: ['#Property CRM', '#Site Visits', '#Brochure Flow', '#Video Walkthroughs'],
    softwareTitle: 'Real Estate Lead CRM & Inventory System',
    softwareFeatures: [
      'Property Inventory Matrix (Residential, Commercial, Plots, Rentals)',
      'Lead Ingestion from Website, MagicBricks, 99acres & Social Ads',
      'Lead Status Pipeline (New, Contacted, Site Visit Scheduled, Deal Closed)',
      'Automated Follow-Up Reminders & Agent Assignment',
      'Site Visit Scheduling & Buyer Requirement Matching',
      'Payment Schedule Milestones & Commission Tracking',
    ],
    webTitle: 'High-Impact Real Estate Portal',
    webFeatures: [
      'Luxury Property Showcase with 4K Photos, Floorplans & Video Walkthroughs',
      'Interactive Search by Budget, Location, BHK & Property Type',
      'Instant Schedule Site Visit & Request Brochure Lead Capture',
      'Interactive Google Maps with Nearby Schools, Hospitals & Metro Highlights',
      'WhatsApp Direct Inquiry Link for Every Listed Property',
      'Admin CMS for Rapid Property Listing & Banner Publishing',
    ],
    benefits: [
      'Cinematic Drone & Video Editing from our Creative Division',
      'High-Conversion Landing Page Templates for New Projects',
      'Direct WhatsApp Instant Brochure Delivery Flow',
    ],
    ctaText: 'Discuss Real Estate System',
  },
  {
    id: 'school',
    name: 'School & Institute Education Solution',
    category: 'Education',
    image: '/images/solutions/school.jpg',
    tagline: 'Comprehensive educational institution ecosystem — student records, attendance, fee collection, staff management, and admissions web portal.',
    summary: 'Modernize campus administration. Replace manual fee registers, publish digital circulars, and provide parents with a transparent admission portal.',
    tags: ['#Student ERP', '#Fee Tracking', '#Attendance', '#Admissions Portal'],
    softwareTitle: 'School Management & Student ERP',
    softwareFeatures: [
      'Student Enrollment, Class Allocation & Roll Number Database',
      'Daily Student & Teacher Attendance with SMS / WhatsApp Alerts',
      'Fee Structure, Invoicing, Due Reminders & Online Fee Collection',
      'Exam Timetable, Marks Entry & Report Card Generation',
      'Teacher Management & Class Subject Assignment',
      'Parent Communication Portal & Circular Notices',
    ],
    webTitle: 'Official School & Institute Web Portal',
    webFeatures: [
      'Academic Curriculum, Infrastructure & Vision Showcase',
      'Online Admission Enquiry & Application Submission Form',
      'School Events Gallery, Annual Function Videos & Achievements',
      'Notice Board for Holidays, Exam Schedules & Circulars',
      'Faculty & Principal Message Section',
      'Location Map & Direct Admission Helpline Contact',
    ],
    benefits: [
      'Automated Fee Receipt Generation',
      'Parent WhatsApp Updates Gateway Integration',
      'Staff Training for Front Office & Clerical Staff',
    ],
    ctaText: 'Digitize Educational Institution',
  },
  {
    id: 'general-business',
    name: 'General Business Enterprise Solution',
    category: 'Custom Enterprise',
    image: '/images/solutions/general-business.jpg',
    tagline: 'Custom digital systems built around your specific business model — streamline CRM, automate billing, control inventory, and dominate online.',
    summary: 'Your business does not have to fit generic off-the-shelf software. We build bespoke software and modern websites around the way you actually operate.',
    tags: ['#Custom Workflow', '#Integrated CRM', '#Billing & GST', '#Mobile Ready'],
    softwareTitle: 'Custom Business Software & Automation Engine',
    softwareFeatures: [
      'Custom Workflow Engine Tailored to Your Specific Operations',
      'CRM & Lead Pipeline Management',
      'Invoicing, Quotations, GST Billing & Expense Tracking',
      'Warehouse Inventory & Stock Alerts',
      'Employee Roles, Permissions & Task Tracking',
      'Real-Time Executive Analytics & Exportable Reports',
    ],
    webTitle: 'Corporate Business Website & Web App',
    webFeatures: [
      'Custom Brand Identity Design & High-Performance Pages',
      'Service Showcase with Conversion-Driven Call-To-Actions',
      'Lead Capture Forms & Automated CRM Ingestion',
      'Customer Portal / Secure Client Login Area',
      'WhatsApp Click-to-Chat & Location Integration',
      'SEO Ready Architecture for Organic Google Leads',
    ],
    benefits: [
      'Unified Tech & Creative Support Under One Roof',
      'Scalable Cloud Architecture Ready to Grow With You',
      'Dedicated Project Manager & Ongoing Maintenance',
    ],
    ctaText: 'Discuss My Business System',
  },
];

export const PORTFOLIO_DATA: PortfolioItem[] = [
  {
    id: 'udaipur-wedding',
    title: 'The Royal Heritage of Udaipur',
    category: 'Wedding',
    duration: '04:45',
    client: 'Ranawat & Singhania Families',
    year: '2025',
    description:
      'A 3-day royal palace wedding film shot in Jagmandir, Udaipur. Edited with orchestral Indian classical symphony, featuring dramatic slow-motion palace entries, intimate royal vows, and night fireworks.',
    highlights: [
      'Multi-day footage condensed into a non-linear emotional narrative',
      'Specialized skin tone color grading preserving royal bridal jewelry sheen',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-bride-with-henna-tattoos-41315-large.mp4',
  },
  {
    id: 'vayu-apparel',
    title: 'VAYU Apparel: Monsoon Velocity',
    category: 'Commercial',
    duration: '00:60',
    client: 'VAYU Performance Wear Mumbai',
    year: '2025',
    description:
      'High-octane television and digital ad campaign filmed across the rain-soaked streets of South Mumbai and Bandra-Worli Sea Link. Showcases rain-repellent fabric under torrential monsoon conditions.',
    highlights: [
      'Kinetic match cuts synchronized to heavy electronic trap beats',
      'Speed ramp transitions timed with droplet impacts and athlete sprints',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-top-view-of-a-table-with-different-production-equipment-43285-large.mp4',
  },
  {
    id: 'code-to-crores',
    title: 'Code to Crores: India Startup Boom',
    category: 'YouTube',
    duration: '22:15',
    client: 'TechBharat Originals',
    year: '2025',
    description:
      'A 22-minute documentary-style YouTube deep dive into Bengaluru tech entrepreneurs. Garnered over 1.4 million views with an average viewer retention rate of 68%.',
    highlights: [
      'Story-first pacing maintaining viewer interest across complex economic concepts',
      'Custom 2.5D archival photo parallax animations and real-time funding graphs',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-man-working-on-a-computer-43288-large.mp4',
  },
  {
    id: 'silent-passes',
    title: 'The Silent Passes: Khardung La',
    category: 'Travel',
    duration: '06:12',
    client: 'Royal Enfield Adventure Stories',
    year: '2024',
    description:
      'A motorcycle travel odyssey navigating the treacherous cold desert routes of Ladakh, Changthang plateau, and Pangong Tso. Blending drone sweeps, wind sounds, and poignant solitude.',
    highlights: [
      'Immense spatial soundscape capturing sub-zero mountain gales and engine rumbles',
      'Gentle filmic transitions letting the Himalayan grandeur breathe naturally',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-drone-footage-of-a-tropical-island-41579-large.mp4',
  },
  {
    id: 'mughal-legacy',
    title: 'Geometry of the Sacred: Mughal Legacy',
    category: 'Islamic',
    duration: '08:30',
    client: 'Al-Hekmah Cultural Foundation',
    year: '2025',
    description:
      'An educational cultural documentary exploring the symmetry, Arabic calligraphy, and spiritual acoustic design of the Jama Masjid of Delhi and Taj Mahal complexes.',
    highlights: [
      'Respectful, meditative pacing with elegant visual geometry alignments',
      'Subtle Urdu/Arabic calligraphy title cards with gold leaf metallic finish',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1542816417-0983c9c9ad53?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-detail-of-an-ancient-arch-in-a-mosque-43287-large.mp4',
  },
  {
    id: 'founder-playbook',
    title: 'The 60-Second Founder Playbook',
    category: 'Reels',
    duration: '00:58',
    client: 'Sharan Hegde & Top Creators',
    year: '2025',
    description:
      'A series of 24 hyper-retention vertical reels edited for top finance and business influencers. Delivered an average of 3.2M impressions per reel with a 94% retention rate.',
    highlights: [
      'Hook animation in frame 1 with bold kinetic typographic punchlines',
      'Pop-up illustrated charts, coins, and screen mockups in sub-second tempo',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-woman-recording-a-dance-with-her-phone-41586-large.mp4',
  },
  {
    id: 'beparwah',
    title: 'Beparwah (Acoustic Desi Hip-Hop)',
    category: 'Music Video',
    duration: '03:40',
    client: 'Gully Beat Records',
    year: '2024',
    description:
      'Raw, visceral music video cut to a blend of classical sarangi and heavy bass beats. Set in the night alleys of Old Delhi with neon backlights and smoking tea stalls.',
    highlights: [
      'Precision beat-drop cuts and speed ramp accents on 808 sub hits',
      'Atmospheric smoke and night light bloom grade',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-dj-playing-music-in-a-nightclub-43292-large.mp4',
  },
  {
    id: 'tata-innoverse',
    title: 'Tata InnoVerse: Building India’s Future',
    category: 'Corporate',
    duration: '05:10',
    client: 'Tata Group Innovation Forum',
    year: '2024',
    description:
      'High-level corporate brand film showcased at the World Economic Forum and national summit, outlining India’s manufacturing, aerospace, and green hydrogen leap.',
    highlights: [
      'Sophisticated pacing with clean executive voice-over mastering',
      'Minimalist lower thirds with aerospace blueprint motion graphics',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-group-of-businesspeople-in-a-meeting-room-41578-large.mp4',
  },
  {
    id: 'delhi-dialogues',
    title: 'The Delhi Dialogues with Kabir Mehta',
    category: 'Podcast',
    duration: '54:20',
    client: 'Eurasia Media',
    year: '2025',
    description:
      'Full season editing of a 3-camera studio podcast featuring policymakers and Bollywood cinematographers. Includes full YouTube master and 10 viral shorts per episode.',
    highlights: [
      'Seamless multi-cam switching matching conversational rhythm and facial expressions',
      'Vocal warmth cleanup using specialized de-reverberation algorithms',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-podcaster-talking-into-a-microphone-43286-large.mp4',
  },
  {
    id: 'sky-villa',
    title: 'The Sky Villa: Worli Seafront',
    category: 'Real Estate',
    duration: '02:30',
    client: 'Oberoi Realty Mumbai',
    year: '2025',
    description:
      'A 10,000 sq ft duplex penthouse walkthrough in Mumbai with panoramic Arabian Sea views. Combining twilight drone flights and gimbal sweeps through Italian marble interiors.',
    highlights: [
      'Gimbal motion smoothing with zero micro-jitters',
      'Sky replacement transforming overcast skies into golden sunset hues',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-living-room-in-a-luxurious-house-43284-large.mp4',
  },
  {
    id: 'chronos-smartwatch',
    title: 'Chronos Smartwatch: 3D Holographic Launch',
    category: 'Motion Graphics',
    duration: '01:15',
    client: 'Titan Smart Wearables',
    year: '2025',
    description:
      'Full CG product reveal featuring photorealistic exploded watch components, sapphire glass refractions, and titanium chassis motion typography.',
    highlights: [
      'Seamless fusion of live-action wrist footage with 3D CGI components',
      'Cinematic optical flares, dust particles, and metallic sheen lighting',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-hands-typing-on-a-keyboard-with-neon-lights-42896-large.mp4',
  },
  {
    id: 'final-clutch',
    title: 'The Final Clutch: BGMI National Finals',
    category: 'Gaming',
    duration: '03:15',
    client: 'Team GodLike & S8UL Esports',
    year: '2024',
    description:
      'High-energy esports championship highlight film synchronizing high-intensity 1v4 clutches with bass drops, crowd roar, and camera shake.',
    highlights: [
      'Sub-frame hitmarker audio synchronization',
      'Dynamic speed ramps transitioning from 60fps to 12fps impact frames',
    ],
    thumbnail: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-gamer-playing-with-headphones-on-41581-large.mp4',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Anwar Haider',
    role: 'FOUNDER & LEAD TECHNOLOGIST',
    badge: 'EXECUTIVE DIRECTION',
    image: '/images/team-anwar-haider.jpg',
    bio: 'Leads creative direction, brand vision, and full-stack software architecture at Sidra Motion. Passionate about merging cinematic visual storytelling with robust business technology.',
    focus: ['Creative Direction', 'Software Architecture', 'DaVinci Resolve & Premiere Pro', 'Full-Stack Web & POS Systems'],
    stack: ['DaVinci Resolve', 'After Effects', 'React', 'Node.js', 'TypeScript'],
    isFounder: true,
  },
  {
    name: 'Syed Shuja',
    role: 'Videography / Sales',
    image: '/images/team-syed-shuja.jpg',
    bio: 'Directs on-location cinematography, brand shoots, and client acquisition. Bridges customer vision into actionable commercial productions.',
    focus: ['Cinematography & Framing', 'Client Solutions & Growth'],
  },
  {
    name: 'Ali Mazhar',
    role: 'Editor',
    image: '/images/team-ali-mazhar.jpg',
    bio: 'Senior video editor specializing in fast-paced social reels, kinetic text animation, color correction, and audio mastering.',
    focus: ['High-Retention Viral Reels', 'Kinetic Subtitles & Sound Design'],
  },
  {
    name: 'Sahil Abdi',
    role: 'Sales Manager',
    image: '/images/team-sahil-abdi.jpg',
    bio: 'Oversees enterprise relationships, project scoping, and digital solution delivery for retail and corporate businesses.',
    focus: ['Business Requirements Analysis', 'Retail Solution Consulting'],
  },
  {
    name: 'Mohd Bilal Naqvi',
    role: 'Sales Executive',
    image: '/images/team-mohd-bilal-naqvi.jpg',
    bio: 'Drives client relations, sales strategy, and business partnerships. Focuses on matching client needs with tailor-made digital and creative solutions.',
    focus: ['Client Relationship Management', 'Sales & Business Outreach'],
  },
  {
    name: 'Neha',
    role: 'Sales & Executive Assistant',
    image: '/images/team-neha.jpg',
    bio: 'Coordinates client communications, manages project scheduling, and assists sales operations to ensure smooth delivery across creative and business solutions.',
    focus: ['Client Communication', 'Sales Coordination'],
  },
];

export const PILLARS_DATA: PillarItem[] = [
  {
    number: '01',
    title: 'One Team For Creative + Technology',
    description: 'No need to hire separate video agencies and web developers. We craft your visual branding and build the software that runs your business.',
    icon: 'Layers',
  },
  {
    number: '02',
    title: 'Custom Solutions, Never Generic Templates',
    description: 'Every video is cut with custom rhythm and every software system is coded around your exact counter workflow.',
    icon: 'Cpu',
  },
  {
    number: '03',
    title: 'Business-Focused Approach',
    description: 'We focus on commercial results — customer retention, increased counter speed, higher average order value, and zero middleman commissions.',
    icon: 'TrendingUp',
  },
  {
    number: '04',
    title: 'Modern Design & Glass Aesthetics',
    description: 'Sophisticated dark palettes, warm white typography, and gold accents give your company an authoritative, world-class digital presence.',
    icon: 'Sparkles',
  },
  {
    number: '05',
    title: 'Easy-to-Use Systems',
    description: 'Software interface so intuitive that counter staff and non-technical employees master it within an hour.',
    icon: 'CheckCircle',
  },
  {
    number: '06',
    title: 'Mobile Friendly by Default',
    description: 'Every web page and software view is optimized for seamless operation on Android phones, iPhones, tablets, and desktops.',
    icon: 'Smartphone',
  },
  {
    number: '07',
    title: 'Scalable Cloud Architecture',
    description: 'Built with modern enterprise stacks (React, TypeScript, Node) ready to support multi-branch and multi-city business expansions.',
    icon: 'Cloud',
  },
  {
    number: '08',
    title: 'WhatsApp Integration Everywhere',
    description: 'Instant customer inquiry buttons, automated bill dispatch, and order status updates delivered directly to customer WhatsApp.',
    icon: 'MessageSquare',
  },
  {
    number: '09',
    title: 'Complete Admin Control',
    description: 'Full administrative control over your website content, product listings, team records, and CRM leads without ongoing dependency.',
    icon: 'Sliders',
  },
  {
    number: '10',
    title: 'Ongoing Support & Future Upgrades',
    description: 'Reliable technical assistance, software feature enhancements, and video revisions ensure your digital presence stays ahead.',
    icon: 'ShieldCheck',
  },
];

export const PROCESS_LIFECYCLE = [
  { step: '01', name: 'Understand', desc: 'We analyze your business workflow, customer pain points, and brand objectives.' },
  { step: '02', name: 'Plan', desc: 'Structured roadmap detailing features, technical architecture, and visual style.' },
  { step: '03', name: 'Design', desc: 'High-fidelity UI/UX mockups or creative storyboards crafted for review.' },
  { step: '04', name: 'Build', desc: 'Clean, modular software engineering and frame-by-frame precision video editing.' },
  { step: '05', name: 'Test', desc: 'Rigorous cross-device quality assurance, speed tests, and audio/visual mastering.' },
  { step: '06', name: 'Launch', desc: 'Live production deployment, domain/hosting configuration, and staff training.' },
  { step: '07', name: 'Support', desc: 'Ongoing maintenance, performance monitoring, and scalable future feature additions.' },
];

export const VIDEO_PIPELINE = [
  { step: 'STAGE 01', title: 'Brief', desc: 'Understanding tone, target audience, and retention objectives.' },
  { step: 'STAGE 02', title: 'Footage', desc: 'Secure cloud upload of 4K camera files or mobile clips.' },
  { step: 'STAGE 03', title: 'Edit', desc: 'Pacing cut, dynamic B-roll, motion graphics, and DaVinci color grading.' },
  { step: 'STAGE 04', title: 'Review', desc: 'Interactive frame-accurate review and quick revision adjustments.' },
  { step: 'STAGE 05', title: 'Final Delivery', desc: 'High-bitrate 4K master files ready for social & broadcast release.' },
];

export const SOFTWARE_PIPELINE = [
  { step: 'PHASE 01', title: 'Requirement', desc: 'Mapping physical counter bottlenecks and business logic.' },
  { step: 'PHASE 02', title: 'UI/UX', desc: 'Designing lightning-fast, intuitive screen layouts.' },
  { step: 'PHASE 03', title: 'Development', desc: 'Full-stack coding with modular architecture and offline sync.' },
  { step: 'PHASE 04', title: 'Testing', desc: 'Hardware printer sync, stress tests, and security validation.' },
  { step: 'PHASE 05', title: 'Deployment', desc: 'Cloud server setup, SSL security, and live data configuration.' },
  { step: 'PHASE 06', title: 'Training', desc: 'Hands-on staff onboarding and operational video walkthroughs.' },
  { step: 'PHASE 07', title: 'Support', desc: 'Continuous updates, data backups, and technical helpdesk.' },
];

export const TESTIMONIALS_DATA = [
  {
    quote:
      'We implemented ClinicMate software for our clinic OPD and token display queue through Sidra Motion. WhatsApp digital prescriptions saved us hours of daily manual work. Extremely professional team in Lucknow!',
    author: 'Dr. Tariq Ahmad',
    role: 'Chief Medical Consultant • Awadh Medicare & Polyclinic, Lucknow',
    project: 'Healthcare Software (ClinicMate)',
  },
  {
    quote:
      'Our multi-counter dining bills, table orders, and thermal KOT printing transformed our peak-hour rushes. Fast GST reports and daily cash reconciliations run without any glitches.',
    author: 'Zaika Grand Restaurant',
    role: 'Operations & Kitchen Management • Zaika Grand Foods, Lucknow',
    project: 'Restaurant POS & Kitchen Display System',
  },
  {
    quote:
      'Managing 500+ pilgrim visa batching, Saudi hotel room allocations, and flight manifests was chaotic until Sidra Motion tailored our KarwanMate portal. Unmatched peace of mind.',
    author: 'Karwan Global Travels',
    role: 'Tour Director • Hajj & Umrah Tour Network',
    project: 'KarwanMate Tour Management ERP',
  },
];

export const FAQS_DATA: FaqItem[] = [
  {
    number: '01',
    category: 'business',
    badge: 'BUSINESS',
    question: 'How do Sidra Motion business solutions differ from generic off-the-shelf software?',
    answer:
      'Most generic software forces your business to change how you work to fit rigid templates. Sidra Motion builds and configures software and websites around your actual counter operations, terminology, staff roles, and customer journeys.',
  },
  {
    number: '02',
    category: 'business',
    badge: 'BUSINESS',
    question: 'Can you provide both the software and the public website for my business?',
    answer:
      'Yes! That is our primary competitive strength. We deliver a complete integrated ecosystem: a fast counter management software, a professional public website, mobile apps, and promotional video content under one unified roof.',
  },
  {
    number: '03',
    category: 'video',
    badge: 'VIDEO',
    question: 'What types of video editing services do you provide?',
    answer:
      'We handle the full spectrum of post-production: Instagram Reels, YouTube Shorts, talking head interviews, 4K multi-cam podcasts, cinematic brand commercials, real estate walkthroughs, wedding films, 3D motion graphics, and visual effects (VFX).',
  },
  {
    number: '04',
    category: 'video',
    badge: 'VIDEO',
    question: 'How do I send my raw video footage?',
    answer:
      'You can upload your raw files to Google Drive, Dropbox, WeTransfer, or Frame.io and share the link with us via WhatsApp (+91 6306348371) or email (sidramotion@gmail.com / contact@sidramotion.com). We support all camera formats including Sony S-Log, Canon C-Log, ProRes, and mobile footage.',
  },
  {
    number: '05',
    category: 'web',
    badge: 'WEB',
    question: 'Are your websites mobile-friendly and optimized for Google search?',
    answer:
      'Every website we develop is built mobile-first with responsive layouts, modern dark & gold aesthetics, high-speed page performance, clean semantic HTML, schema markup, and meta tags engineered for local Google search visibility.',
  },
  {
    number: '06',
    category: 'software',
    badge: 'SOFTWARE',
    question: 'Can your software work with thermal receipt printers and barcode scanners?',
    answer:
      'Yes. Our point-of-sale and business systems integrate seamlessly with standard thermal receipt printers, USB/Bluetooth barcode scanners, and water-resistant tag printers.',
  },
  {
    number: '07',
    category: 'software',
    badge: 'APP',
    question: 'Can you build mobile apps for both Android and iOS?',
    answer:
      'Yes! We build high-performance mobile applications using Flutter and React Native, providing unified performance across Android and iOS devices, complete with user logins, push notifications, and payment processing.',
  },
  {
    number: '08',
    category: 'web',
    badge: 'HOSTING',
    question: 'Do you assist with domain registration, hosting, and SSL certificates?',
    answer:
      'Yes, we manage the complete technical setup including domain configuration, high-speed cloud SSD hosting, automated SSL encryption, and business email setups.',
  },
  {
    number: '09',
    category: 'pricing',
    badge: 'PROCESS',
    question: 'How do we get started with a project or consultation?',
    answer:
      'Simply tap our direct WhatsApp button (+91 6306348371), call us directly, or submit an inquiry through our contact form. We will schedule a direct consultation to discuss your requirements and prepare a custom proposal.',
  },
  {
    number: '10',
    category: 'general',
    badge: 'SUPPORT',
    question: 'What kind of support and training do you provide after delivery?',
    answer:
      'We provide comprehensive staff training (remote or on-site), detailed video documentation, regular cloud backups, and dedicated priority support to keep your operations running smoothly.',
  },
];

export const WEBSITE_PACKAGES = [
  {
    tier: 'STARTER',
    name: 'Basic Website',
    price: '₹4,999',
    unit: '/ one-time',
    popular: false,
    deliverables: [
      '1-3 Clean Static Pages',
      'Fully Mobile Responsive',
      'WhatsApp Click-to-Chat Button',
      'Direct Contact Form Setup',
      'Fast 48-Hour Delivery',
      'Basic On-Page SEO',
    ],
  },
  {
    tier: 'MOST POPULAR CHOICE',
    name: 'Pro Website',
    price: '₹12,499',
    unit: '/ one-time',
    popular: true,
    deliverables: [
      'Up to 5 Custom Styled Pages',
      'Smooth Animations & Transitions',
      'Google Maps & Analytics Integration',
      'Social Media Feed & Links',
      'Speed & Performance Optimization',
      'Priority WhatsApp Support',
    ],
  },
  {
    tier: 'ENTERPRISE',
    name: 'Business Premium',
    price: '₹24,999',
    unit: '/ one-time',
    popular: false,
    deliverables: [
      'Full Custom Multi-Page Website',
      'Admin Dashboard / CMS Ready',
      'Product / Service Catalog with Filter',
      'Custom Lead Generation Workflows',
      'High-Converting Landing Pages',
      'Complete SEO & Schema Setup',
    ],
  },
];

export const RATE_CARD_ITEMS = [
  {
    name: 'Basic Video Editing',
    desc: 'Trimming, simple cuts, audio sync, background music addition.',
    price: '₹499 / video',
    unitPrice: 499,
  },
  {
    name: 'Instagram Reels / Shorts',
    desc: 'Kinetic subtitles, zooms, sound design, viral retention hook pacing.',
    price: '₹799 / reel',
    unitPrice: 799,
  },
  {
    name: 'Motion Graphics',
    desc: '2D/3D title cards, logo animations, animated lower thirds, infographics.',
    price: '₹1,499 / scene',
    unitPrice: 1499,
  },
  {
    name: 'Premium Editing & VFX',
    desc: 'Advanced multi-cam storytelling, cinematic color grade, soundscapes, VFX.',
    price: '₹2,499 / min',
    unitPrice: 2499,
  },
  {
    name: 'YouTube Thumbnails',
    desc: 'High CTR concepts, 3D face cutouts, glowing effects, bold typography.',
    price: '₹299 / thumb',
    unitPrice: 299,
  },
  {
    name: 'Website Development',
    desc: 'Mobile responsive, high speed, SEO ready, direct lead capture.',
    price: '₹4,999 / project',
    unitPrice: 4999,
  },
];

export const ESTIMATOR_ITEMS = [
  { id: 'reels', name: 'Instagram Reels / Shorts', unitPrice: 799 },
  { id: 'basic-video', name: 'Basic Video Editing', unitPrice: 499 },
  { id: 'motion', name: 'Motion Graphics', unitPrice: 1499 },
  { id: 'thumbs', name: 'YouTube Thumbnails', unitPrice: 299 },
  { id: 'basic-web', name: 'Basic Website', unitPrice: 4999 },
  { id: 'pro-web', name: 'Pro Website', unitPrice: 12499 },
];
