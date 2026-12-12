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
  designation: 'Deputy Regional Manager',
  organization: 'AU Small Finance Bank',
  division: 'Microfinance Operations',
  currentPeriod: 'July 2025 – Present',
  qualificationShort: 'MBA – Food & Agri Business Management',
  mbaHighlight: {
    degree: 'MBA',
    specialization: 'Food & Agri Business Management',
    institution: 'Imperial School of Agri Business (ISAB), Greater Noida',
    period: '2023–2025',
  },
  positioning: [
    'Regional Management',
    'Microfinance Operations',
    'Business Development',
    'Team Leadership',
    'Banking Operations',
    'Agricultural Business Exposure',
  ],
  heroHeadline: 'Driving Operational Excellence Through Leadership & Business Growth.',
  heroIntro:
    "An MBA professional in Food & Agri Business Management, currently serving as Deputy Regional Manager at AU Small Finance Bank. Experience spans microfinance operations, field-team coordination, collection monitoring, customer engagement and business development.",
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
      alt: 'Ansar Ahamad seated in a formal grey blazer and black shirt, demonstrating executive composure and leadership',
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
    'Personal executive portfolio representing Ansar Ahamad. Company trademarks and logos belong to their respective organizations and are shown solely to identify employment and internship history.',
};

export const aboutData = {
  eyebrow: 'Executive Profile',
  title: 'Bridging MBA Management Acumen with Disciplined Banking Operations.',
  lead:
    'An MBA graduate in Food & Agri Business Management with professional experience in microfinance field operations and agricultural sales and marketing. Currently working as a Deputy Regional Manager at AU Small Finance Bank, coordinating branch operations, monitoring collections and business performance, guiding field teams and supporting credit-quality processes.',
  supporting:
    'Combining formal management education from Imperial School of Agri Business (ISAB) and an agricultural science foundation with hands-on field execution, his work centers on reliable branch coordination, structured JLG/CGT/GRT credit governance, timely resolution of operational gaps, and transparent performance reporting.',
  corporateFocusAreas: [
    {
      index: '01',
      title: 'Regional Management',
      detail: 'Coordinating branch teams and overseeing field execution across assigned microfinance locations.',
    },
    {
      index: '02',
      title: 'Microfinance Operations',
      detail: 'Managing daily collection schedules, demand tracking, FTOD follow-up, and group lending workflows.',
    },
    {
      index: '03',
      title: 'Business Development',
      detail: 'Monitoring business pipelines, rural market outreach, and structured customer engagement.',
    },
    {
      index: '04',
      title: 'Team Leadership',
      detail: 'Guiding field officers on customer visits, reporting discipline, and timely closure of pending tasks.',
    },
    {
      index: '05',
      title: 'Banking Operations',
      detail: 'Reviewing branch-level performance, supporting branch audits, and reinforcing credit quality checks.',
    },
    {
      index: '06',
      title: 'Agricultural Business Exposure',
      detail: 'MBA & B.Sc. Agriculture training paired with Hapur village outreach, crop trials, and bio-product promotion.',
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
    period: '1 April 2024 – 31 May 2024',
    location: 'Hapur, Uttar Pradesh',
    logo: {
      src: '/logos/godrej.svg',
      alt: 'Godrej corporate logo',
      lightFrame: true,
    },
    summary:
      'Executed intensive rural outreach, crop demonstration trials, and farmer demand-generation campaigns across Hapur.',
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
      'Dates marked provisional pending verification against internship records (source CV records "1 May 2024 to 31 June 2024").',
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
    title: 'MIS & Daily Business Performance Reporting',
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
  title: 'Field-Proven Execution Across Agri-Business & Organizations.',
  disclaimer:
    'Figures below reflect verified outcomes from the Godrej Agrovet Limited internship (Hapur, April–May 2024) and overall career history, not AU Small Finance Bank portfolio metrics.',
  metrics: [
    {
      id: 'villages',
      numericTarget: 30,
      suffix: '+',
      label: 'Villages Covered',
      context: 'Field outreach across Hapur during Godrej Agrovet internship',
    },
    {
      id: 'farmers',
      numericTarget: 800,
      suffix: '+',
      label: 'Farmers Engaged',
      context: 'Direct product awareness, demonstrations & structured follow-up',
    },
    {
      id: 'trials',
      numericTarget: 30,
      suffix: '+',
      label: 'Product Demo Trials',
      context: 'Gracia & Terra-Sorb field trials in sugarcane and chilli crops',
    },
    {
      id: 'organizations',
      numericTarget: 3,
      suffix: '',
      label: 'Organizations Served',
      context: 'AU Small Finance Bank, Godrej Agrovet Ltd. & Syngenta India Ltd.',
    },
  ] as HighlightMetric[],
};

export const educationList: EducationItem[] = [
  {
    id: 'mba',
    degree: 'MBA – Food & Agri Business Management',
    institution: 'Imperial School of Agri Business (ISAB)',
    location: 'Greater Noida',
    period: '2023 – 2025',
    periodVerified: true,
    featured: true,
  },
  {
    id: 'bsc-ag',
    degree: 'B.Sc. Agriculture',
    institution: 'Dr. Ram Manohar Lohia Avadh University',
    location: 'Ayodhya',
    period: '2022',
    periodVerified: true,
  },
  {
    id: 'intermediate',
    degree: 'Intermediate',
    institution: 'A.H. Inter College',
    location: 'Musafirkhana, Amethi',
    period: '2018',
    periodVerified: true,
  },
  {
    id: 'high-school',
    degree: 'High School',
    institution: 'Girija B Singh Inter College',
    location: 'Achalpur, Amethi',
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
    title: 'Digital Marketing Course',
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
