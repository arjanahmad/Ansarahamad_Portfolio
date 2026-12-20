export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  division?: string;
  period: string;
  isCurrent?: boolean;
  isProvisional?: boolean;
  verificationNote?: string;
  location?: string;
  logo?: {
    src: string;
    fallback?: string;
    alt: string;
    lightFrame?: boolean;
  };
  summary: string;
  responsibilities: string[];
}

export type ExpertiseCategory = 'All' | 'Operations' | 'Leadership' | 'Governance' | 'Agri-Business';

export interface ExpertiseItem {
  id: string;
  title: string;
  category: Exclude<ExpertiseCategory, 'All'>;
  description: string;
}

export interface HighlightMetric {
  id: string;
  numericTarget: number;
  suffix: string;
  label: string;
  context: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location?: string;
  period: string;
  periodVerified: boolean;
  featured?: boolean;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  focus: string;
  credentialUrl?: string;
}

export const navigationItems: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'expertise', label: 'Expertise', href: '#expertise' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'certifications', label: 'Certifications', href: '#certifications' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const profileData = {
  fullName: 'Ansar Ahamad',
  wordmark: 'ANSAR AHAMAD',
  signatureTitle: 'The Signature Experience',
  designation: 'Deputy Regional Manager',
  organization: 'AU Small Finance Bank',
  division: 'Microfinance Operations',
  currentPeriod: 'July 2025 – Present',
  qualificationShort: 'MBA — Food & Agri Business Management',
  mbaHighlight: {
    degree: 'MBA',
    specialization: 'Food & Agri Business Management',
    institution: 'Imperial School of Agri Business',
    institutionDetail: 'Imperial School of Agri Business (ISAB), Greater Noida',
    period: '2023–2025',
  },
  positioning: [
    'Management Education',
    'Microfinance Operations',
    'Regional Coordination',
    'Business Development',
    'Team Leadership',
    'Agricultural Business Exposure',
  ],
  heroHeadline: 'Leadership. Operations. Business Growth.',
  heroIntro:
    'Building operational excellence through strategic management, field leadership and business understanding.',
  availability: 'Open to field travel & regional relocation',
  regionalScope: 'Assigned Branch & Field Locations',
  resume: {
    url: '/resume/Ansar-Ahamad-Resume.pdf',
    fileName: 'Ansar-Ahamad-Resume.pdf',
  },
  logos: {
    auBank: {
      webp: '/logos/au-small-finance-bank.webp',
      png: '/logos/au-small-finance-bank.png',
      alt: 'AU Small Finance Bank official logo',
      width: 772,
      height: 342,
    },
    godrej: {
      svg: '/logos/godrej.svg',
      alt: 'Godrej corporate logo',
    },
    syngenta: {
      svg: '/logos/syngenta.svg',
      alt: 'Syngenta corporate logo',
    },
  },
  images: {
    heroBlazer: {
      avif: '/images/ansar-blazer-hero.avif',
      webp: '/images/ansar-blazer-hero.webp',
      fallback: '/images/ansar-blazer-hero.jpg',
      alt: 'Ansar Ahamad seated in a formal grey blazer and black shirt with joined hands',
      width: 800,
      height: 1000,
    },
    fieldBank: {
      avif: '/images/ansar-portrait-primary.avif',
      webp: '/images/ansar-portrait-primary.webp',
      fallback: '/images/ansar-portrait-primary.jpg',
      alt: 'Ansar Ahamad in a black formal shirt wearing his AU Small Finance Bank identification badge',
      width: 576,
      height: 1024,
    },
  },
  contact: {
    phoneDisplay: '+91 9889599101',
    phoneHref: 'tel:+919889599101',
    email: 'ansarahamad0881@gmail.com',
    emailHref: 'mailto:ansarahamad0881@gmail.com',
    linkedinUrl: 'https://www.linkedin.com/in/ansar-ahamad-817537294',
    linkedinLabel: 'linkedin.com/in/ansar-ahamad-817537294',
  },
  footerTagline: 'Built with purpose, driven by continuous growth.',
  affiliationDisclaimer:
    'Independent personal portfolio representing Ansar Ahamad. Company trademarks and logos belong to their respective organizations and are shown solely to identify employment and internship history.',
};

export const aboutData = {
  eyebrow: 'Executive Profile',
  title: 'Management Education Anchored in Field Execution.',
  lead:
    'An MBA graduate in Food & Agri Business Management with professional experience in microfinance field operations and agricultural sales and marketing. Currently serving as Deputy Regional Manager at AU Small Finance Bank, coordinating branch operations, monitoring collections and business performance, guiding field teams and supporting credit-quality processes.',
  supporting:
    'Trained at Imperial School of Agri Business (ISAB) with an undergraduate foundation in B.Sc. Agriculture, his work combines strategic business understanding with disciplined execution across JLG, CGT, and GRT governance, customer relationship management, and branch audit support.',
  corporateFocusAreas: [
    {
      index: '01',
      title: 'Management Education',
      detail: 'MBA in Food & Agri Business Management (ISAB, 2023–2025) backed by B.Sc. Agriculture.',
    },
    {
      index: '02',
      title: 'Microfinance Operations',
      detail: 'Managing daily collection performance, demand, FTOD follow-up, and group-loan workflows.',
    },
    {
      index: '03',
      title: 'Regional Coordination',
      detail: 'Coordinating branch teams across assigned locations and aligning updates with reporting managers.',
    },
    {
      index: '04',
      title: 'Business Development',
      detail: 'Monitoring business pipelines, rural outreach, and structured customer engagement.',
    },
    {
      index: '05',
      title: 'Team Leadership',
      detail: 'Guiding field staff on customer visits, reporting accuracy, and timely closure of pending tasks.',
    },
    {
      index: '06',
      title: 'Agricultural Business Exposure',
      detail: 'Rural demand generation across Hapur villages, farmer outreach, and crop demonstration trials.',
    },
  ],
};

export const experienceList: ExperienceItem[] = [
  {
    id: 'au-small-finance-bank',
    role: 'Deputy Regional Manager',
    organization: 'AU Small Finance Bank',
    division: 'Microfinance Operations',
    period: 'July 2025 – Present',
    isCurrent: true,
    location: 'Assigned Branch Locations',
    logo: {
      src: '/logos/au-small-finance-bank.webp',
      fallback: '/logos/au-small-finance-bank.png',
      alt: 'AU Small Finance Bank official logo',
    },
    summary:
      'Leading regional microfinance field operations, coordinating across branch teams, safeguarding credit quality through JLG/CGT/GRT governance, and driving disciplined collection and business performance.',
    responsibilities: [
      'Oversee microfinance field operations and coordinate with branch teams across assigned locations.',
      'Monitor daily collection performance, demand, FTOD and business pipeline; follow up on performance gaps with the team.',
      'Guide field staff on customer visits, group-loan processes, reporting and timely closure of pending tasks.',
      'Review branch-level performance, communicate regular updates to reporting managers, and support branch audit responsibilities.',
      'Manage JLG, CGT and GRT processes and conduct house verification of prospective customers to support credit quality.',
    ],
  },
  {
    id: 'godrej-agrovet',
    role: 'Sales & Marketing Intern',
    organization: 'Godrej Agrovet Limited',
    period: 'April 2024 – May 2024',
    location: 'Hapur, Uttar Pradesh',
    logo: {
      src: '/logos/godrej.svg',
      alt: 'Godrej corporate logo',
      lightFrame: true,
    },
    summary:
      'Executed intensive rural outreach, crop demonstration trials, and farmer demand-generation campaigns across Hapur (1 April 2024 – 31 May 2024).',
    responsibilities: [
      'Conducted field visits and farmer interactions across 30+ villages in Hapur.',
      'Engaged with 800+ farmers through product awareness, demonstrations and structured follow-ups.',
      'Supported 30+ product demonstration trials for Gracia and Terra-Sorb in sugarcane and chilli crops.',
      'Assisted in demand-generation activities, farmer meetings and product promotion.',
    ],
  },
  {
    id: 'syngenta-india',
    role: 'Sales & Demand Generation Intern',
    organization: 'Syngenta India Limited',
    period: 'May – June 2024 (Provisional)',
    isProvisional: true,
    logo: {
      src: '/logos/syngenta.svg',
      alt: 'Syngenta corporate logo',
      lightFrame: true,
    },
    verificationNote:
      'Provisional display pending verification: source CV lists "1 May 2024 to 31 June 2024" (June has 30 days and overlaps May with Godrej Agrovet).',
    summary:
      'Supported field-level agricultural outreach, farmer engagement, and demand-generation initiatives for Syngenta Bio Products.',
    responsibilities: [
      'Supported farmer engagement across rural territories.',
      'Conducted field-level product awareness activities.',
      'Supported demand-generation activities for Syngenta Bio Products.',
    ],
  },
];

export const expertiseList: ExpertiseItem[] = [
  {
    id: 'microfinance-operations',
    title: 'Microfinance Operations',
    category: 'Operations',
    description:
      'End-to-end oversight of field-level group lending workflows, branch execution, and operational continuity.',
  },
  {
    id: 'portfolio-collection-monitoring',
    title: 'Portfolio & Collection Monitoring',
    category: 'Operations',
    description:
      'Daily tracking of collection efficiency, demand schedules, FTOD follow-up, and early gap resolution.',
  },
  {
    id: 'team-handling',
    title: 'Team Handling',
    category: 'Leadership',
    description:
      'Guiding field officers on customer engagement, disciplined reporting, and timely closure of pending tasks.',
  },
  {
    id: 'field-operations',
    title: 'Field Operations',
    category: 'Operations',
    description:
      'Structured field visits, rural territory coordination, and hands-on support for frontline banking and agri teams.',
  },
  {
    id: 'branch-coordination',
    title: 'Branch Coordination',
    category: 'Leadership',
    description:
      'Aligning branch teams across assigned locations and communicating clear performance updates to regional leadership.',
  },
  {
    id: 'crm',
    title: 'Customer Relationship Management',
    category: 'Leadership',
    description:
      'Building trust-based relationships with rural borrowers, group members, and farming communities.',
  },
  {
    id: 'audit-compliance',
    title: 'Audit & Compliance Support',
    category: 'Governance',
    description:
      'Executing branch audit responsibilities and reinforcing adherence to institutional lending standards.',
  },
  {
    id: 'mis-reporting',
    title: 'MIS & Daily Business Reporting',
    category: 'Governance',
    description:
      'Reviewing daily branch numbers, pipeline status, and collection MIS to keep leadership informed.',
  },
  {
    id: 'jlg-cgt-grt',
    title: 'JLG, CGT & GRT Processes',
    category: 'Governance',
    description:
      'Managing Joint Liability Group formation, Compulsory Group Training, Group Recognition Tests, and house verification.',
  },
  {
    id: 'farmer-engagement',
    title: 'Farmer Engagement',
    category: 'Agri-Business',
    description:
      'Conducting village-level meetings, crop demonstrations, and advisory conversations with farming households.',
  },
  {
    id: 'sales-marketing',
    title: 'Sales & Marketing',
    category: 'Agri-Business',
    description:
      'Field promotion and market outreach for agricultural inputs and financial solutions in rural markets.',
  },
  {
    id: 'demand-generation',
    title: 'Demand Generation',
    category: 'Agri-Business',
    description:
      'Driving product trials, awareness campaigns, and structured follow-ups that convert interest into adoption.',
  },
];

export const highlightsData = {
  eyebrow: 'Verified Field Impact',
  title: 'Measured Field Execution in Agri-Business Outreach.',
  attribution: 'Godrej Agrovet Limited Internship · Hapur, Uttar Pradesh (1 April 2024 – 31 May 2024)',
  disclaimer:
    'Figures above reflect verified field outcomes from the Godrej Agrovet Limited internship (Hapur, April–May 2024), not AU Small Finance Bank portfolio metrics.',
  metrics: [
    {
      id: 'villages',
      numericTarget: 30,
      suffix: '+',
      label: 'Villages Covered',
      context: 'Direct rural territory visits and outreach across Hapur',
    },
    {
      id: 'farmers',
      numericTarget: 800,
      suffix: '+',
      label: 'Farmers Engaged',
      context: 'Product awareness sessions, demonstrations & structured follow-up',
    },
    {
      id: 'trials',
      numericTarget: 30,
      suffix: '+',
      label: 'Product Demonstration Trials',
      context: 'Gracia & Terra-Sorb field trials in sugarcane and chilli crops',
    },
  ] as HighlightMetric[],
};

export const educationList: EducationItem[] = [
  {
    id: 'mba',
    degree: 'MBA – Food & Agri Business Management',
    institution: 'Imperial School of Agri Business',
    location: 'Greater Noida',
    period: '2023 – 2025',
    periodVerified: true,
    featured: true,
  },
  {
    id: 'bsc-ag',
    degree: 'B.Sc. Agriculture',
    institution: 'Dr Ram Manohar Lohia Avadh University',
    location: 'Ayodhya',
    period: '2022',
    periodVerified: true,
  },
  {
    id: 'intermediate',
    degree: 'Intermediate',
    institution: 'A.H. Inter College, Musafirkhana, Amethi',
    location: 'Amethi',
    period: '2018',
    periodVerified: true,
  },
  {
    id: 'high-school',
    degree: 'High School',
    institution: 'Girija B Singh Inter College, Achalpur, Amethi',
    location: 'Amethi',
    period: 'Year not provided in CV',
    periodVerified: false,
  },
];

export const certificationList: CertificationItem[] = [
  {
    id: 'udemy-excel',
    title: 'Excel: Beginner to Advanced',
    issuer: 'Udemy',
    focus: 'Structured data tracking, spreadsheet modeling, and MIS reporting workflows.',
  },
  {
    id: 'udemy-digital-marketing',
    title: 'Digital Marketing',
    issuer: 'Udemy',
    focus: 'Market communication, campaign fundamentals, and audience engagement.',
  },
];

export const personalDetailsData = {
  languages: [
    { name: 'Hindi', note: 'Professional fluency' },
    { name: 'English', note: 'Professional fluency' },
  ],
  interests: [
    {
      name: 'Badminton',
      context: 'Active court sport supporting stamina and agility',
    },
    {
      name: 'Swimming',
      context: 'Endurance and disciplined personal fitness',
    },
    {
      name: 'Personal Finance & Investing',
      context: 'Continuous study of capital allocation and financial discipline',
    },
  ],
};
