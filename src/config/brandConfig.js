/**
 * Central configuration for Golden Gadre presentation demo.
 * Update placeholder contact details and business metadata below before production deployment.
 */
export const BRAND_CONFIG = {
  name: 'Golden Gadre',
  domain: 'https://goldengadre.com/',
  tagline: 'Gold-Related Financial Solutions',
  heroMessaging:
    'Facing gold loan problems? We solve with instant funding and purchase your gold.',
  isDemoMode: true,
  contact: {
    phoneDisplay: '[Placeholder: +91 98XXX XXXXX]',
    phoneHref: 'tel:+919800000000',
    whatsappNumber: '919800000000', // Replace with confirmed WhatsApp number (digits only with country code)
    whatsappDisplay: '[Placeholder: +91 98XXX XXXXX]',
    emailDisplay: '[Placeholder: enquiries@goldengadre.com]',
    emailHref: 'mailto:enquiries@goldengadre.com',
    addressLine1: '[Placeholder: Office Suite / Building Name]',
    addressLine2: '[Placeholder: Street Address, City, PIN Code]',
    hours: '[Placeholder: Mon – Sat, 10:00 AM – 7:00 PM]',
  },
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Services', href: '#services' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'FAQs', href: '#faqs' },
  { label: 'Contact', href: '#contact' },
];

export const SERVICE_OPTIONS = [
  'Gold Loan Assistance',
  'Instant Funding',
  'Gold Purchase',
  'General Enquiry',
];

export const SERVICES_DATA = [
  {
    id: 'gold-loan-assistance',
    tag: 'Gold Loan Assistance',
    serviceValue: 'Gold Loan Assistance',
    title: 'Need Help With Your Gold Loan?',
    description:
      'Explore available assistance and understand possible options for your gold-related financial concerns.',
    ctaLabel: 'Enquire Now',
    image: '/images/service-loan.jpg',
    imageAlt: 'Brushed fine gold bullion bar resting on dark charcoal slate',
  },
  {
    id: 'instant-funding',
    tag: 'Instant Funding',
    serviceValue: 'Instant Funding',
    title: 'Looking For Quick Financial Support?',
    description:
      'Connect with our team to understand available funding options and discuss your requirements.',
    ctaLabel: 'Get In Touch',
    image: '/images/service-funding.jpg',
    imageAlt: 'Stacked fine gold bullion ingots illuminated on dark obsidian stone',
  },
  {
    id: 'gold-purchase',
    tag: 'Gold Purchase',
    serviceValue: 'Gold Purchase',
    title: 'Looking To Sell Your Gold?',
    description:
      'Connect with our team to enquire about gold purchasing services and understand the process.',
    ctaLabel: 'Explore More',
    image: '/images/service-purchase.jpg',
    imageAlt: 'Precision-cast fine gold bars beside a dark matte tray on charcoal stone',
  },
];

export const TRUST_PILLARS = [
  {
    title: 'Customer-Focused Approach',
    description:
      'Every enquiry is approached with attentiveness to your situation, helping you explore practical paths forward without unnecessary pressure.',
  },
  {
    title: 'Transparent Communication',
    description:
      'We prioritize clear, straightforward conversations so you understand available service options before deciding how you wish to proceed.',
  },
  {
    title: 'Simple Enquiry Process',
    description:
      'Share your requirement through our streamlined enquiry form or direct channels, and connect directly with our team for guidance.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Submit Your Enquiry',
    description:
      'Share your contact details and select the service area you would like to discuss using our enquiry form or direct contact options.',
  },
  {
    step: '02',
    title: 'Connect With Our Team',
    description:
      'A team member reviews your enquiry and reaches out to understand your gold-related financial requirement.',
  },
  {
    step: '03',
    title: 'Understand Available Options',
    description:
      'Receive clear information on the options relevant to your enquiry so you can review everything with clarity.',
  },
  {
    step: '04',
    title: 'Proceed After Confirmation',
    description:
      'Take the next step only once you are comfortable with the discussed process and have confirmed how you wish to move forward.',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'Easy Communication',
    description:
      'Reach our team effortlessly via enquiry form, direct phone call, or WhatsApp for prompt, respectful responses.',
  },
  {
    title: 'Customer-Focused Assistance',
    description:
      'Discussions are centered around your specific gold loan or liquidity requirement rather than one-size-fits-all scripts.',
  },
  {
    title: 'Clear Information',
    description:
      'We explain available pathways and next steps in plain language so you can make informed decisions with confidence.',
  },
  {
    title: 'Convenient Enquiry Process',
    description:
      'Initiate a conversation online in under a minute without complicated paperwork just to ask a question.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'What services does Golden Gadre offer?',
    answer:
      'Golden Gadre focuses on gold-related financial assistance, including enquiries regarding gold loan support, funding options, and gold purchasing services. You can submit an enquiry to discuss which service aligns with your needs.',
  },
  {
    question: 'How can I enquire about gold loan assistance?',
    answer:
      'You can submit your details through the Contact section on this website by selecting "Gold Loan Assistance", or reach out directly via the placeholder phone or WhatsApp options provided.',
  },
  {
    question: 'Can I contact Golden Gadre regarding gold purchasing?',
    answer:
      'Yes. Select "Gold Purchase" in the enquiry form or contact our team directly to learn about the process and discuss your requirements.',
  },
  {
    question: 'How can I understand the available funding options?',
    answer:
      'Submit an enquiry selecting "Instant Funding" or "General Enquiry" and share a brief note on your requirements. Our team will connect with you to explain the available options and next steps based on your situation.',
  },
  {
    question: 'How do I get in touch with the team?',
    answer:
      'Use the enquiry form in the Contact section, or click the phone or WhatsApp options once the confirmed business contact numbers are configured. We aim to make starting a conversation straightforward.',
  },
];
