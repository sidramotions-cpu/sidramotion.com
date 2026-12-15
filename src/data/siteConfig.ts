export const SITE_URL = 'https://sidramotion.com';

export const CONTACT = {
  brandName: 'Sidra Motion',
  legalName: 'Sidra Motion Digital Technologies & Creative Media',
  founder: 'Anwar Haider',
  founderRole: 'Owner & Lead Technologist',
  primaryPhoneDisplay: '+91 6306348371',
  primaryPhoneRaw: '6306348371',
  whatsappNumber: '916306348371',
  emails: ['contact@sidramotion.com', 'sidramotion@gmail.com'],
  locationDisplay: 'Lucknow, Uttar Pradesh, India (Service Area)',
  mapsUrl: 'https://maps.app.goo.gl/yTuzzx5fpoWpnUQB8',
  mapsCidUrl: 'https://www.google.com/maps?cid=16857228067682050111',
  socials: [
    { name: 'Instagram', handle: '@sidramotion', url: 'https://instagram.com/sidramotion' },
    { name: 'YouTube', handle: '@sidramotion', url: 'https://youtube.com/@sidramotion' },
    { name: 'LinkedIn', handle: 'Sidra Motion', url: 'https://linkedin.com/company/sidramotion' },
    { name: 'X (Twitter)', handle: '@sidramotion', url: 'https://x.com/sidramotion' },
    { name: 'Facebook', handle: 'Sidra Motion', url: 'https://facebook.com/sidramotion' },
  ],
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const ORGANIZATION_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'ProfessionalService', 'SoftwareCompany'],
  name: 'Sidra Motion',
  alternateName: ['Sidra Motion Software & Studio', 'Sidra Motion Lucknow'],
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}/logo.png`,
  description:
    'Sidra Motion is a premier software company and digital media studio based in Lucknow, Uttar Pradesh. We design and engineer custom business software, ERP systems, clinic software, POS billing solutions, modern websites, and high-impact video productions.',
  telephone: '+916306348371',
  email: ['contact@sidramotion.com', 'sidramotion@gmail.com'],
  priceRange: '₹₹',
  hasMap: CONTACT.mapsUrl,
  maps: CONTACT.mapsCidUrl,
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
    CONTACT.mapsUrl,
    CONTACT.mapsCidUrl,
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
    { '@type': 'Country', name: 'United States' },
    { '@type': 'Country', name: 'United Kingdom' },
    { '@type': 'Country', name: 'Canada' },
    { '@type': 'Country', name: 'Saudi Arabia' },
    { '@type': 'Country', name: 'United Arab Emirates' },
    { '@type': 'Country', name: 'Belgium' },
    { '@type': 'Country', name: 'Turkey' },
    { '@type': 'Country', name: 'Slovenia' },
    { '@type': 'Country', name: 'Philippines' },
    { '@type': 'Country', name: 'Pakistan' },
  ],
  serviceArea: 'Global (USA, UK, Canada, Europe, Middle East, Asia & Lucknow, India)',
};
