export type ItemCategory = 'Books' | 'Notes & Study Material' | 'College Essentials';
export type ConditionTag = 'Like New' | 'Used - Very Good' | 'Used - Good';
export type PaymentMethod = 'Online Payment' | 'Cash on Campus Pickup (COD)';

export interface MarketplaceItem {
  id: string;
  title: string;
  category: ItemCategory;
  condition: ConditionTag;
  price: number;
  seller: string;
  listingType: 'Buy' | 'Exchange';
  verifiedSeller: boolean;
  codeLabel: string;
  reviews: { reviewer: string; rating: number; comment: string }[];
}

export interface CompletedOrder {
  orderId: string;
  items: { title: string; price: number; quantity: number }[];
  subtotal: number;
  commissionRate: number;
  commissionEarned: number;
  sellerPayout: number;
  variableCost: number;
  netContribution: number;
  paymentMethod: PaymentMethod;
  buyerName: string;
  studentId: string;
  pickupPoint: string;
  timestamp: string;
}

// Strictly sourced from Slides 1, 2, 39, 40
export const VENTURE_INFO = {
  name: 'CampusX',
  subtitle: 'Venture Viability Analysis',
  program: 'Wadhwani Foundation',
  institution: 'MITAOE, Pune',
  geographicFocus: 'MITAOE Alandi and nearby colleges in Pune, Maharashtra.',
  miniPitch:
    'We provide a secure, campus-exclusive marketplace that helps students buy, sell, and exchange second-hand books and college essentials at affordable prices.',
  uvp: 'CampusX helps students save money by buying, selling, and exchanging books within their campus.',
  overview:
    'CampusX is an online marketplace for college students to buy, sell, and exchange second-hand books. It helps students save money, reuse books, and find affordable study materials easily.',
  mission:
    'Our mission is to make college books affordable and easily accessible by helping students buy, sell, and exchange second-hand books through CampusX.',
  socialEconomicRelevance:
    'Many students struggle with expensive books, while useful old books go to waste. CampusX helps students save money, reuse books, and support affordable and sustainable education.',
};

// Strictly sourced from Slides 14 & 21 Prototype Screens
export const INITIAL_MARKETPLACE_ITEMS: MarketplaceItem[] = [
  {
    id: 'ppt-item-1',
    title: 'Engineering Mathematics',
    category: 'Books',
    condition: 'Used - Good',
    price: 180,
    seller: 'Campus student',
    listingType: 'Buy',
    verifiedSeller: true,
    codeLabel: 'MATH',
    reviews: [],
  },
  {
    id: 'ppt-item-2',
    title: 'C++ Programming',
    category: 'Books',
    condition: 'Used - Very Good',
    price: 220,
    seller: 'Campus student',
    listingType: 'Buy',
    verifiedSeller: true,
    codeLabel: 'C++',
    reviews: [],
  },
  {
    id: 'ppt-item-3',
    title: 'Lab Coat',
    category: 'College Essentials',
    condition: 'Like New',
    price: 150,
    seller: 'Campus student',
    listingType: 'Buy',
    verifiedSeller: true,
    codeLabel: 'LAB',
    reviews: [],
  },
];

// Strictly sourced from Slides 14 & 21
export const PROTOTYPE_CATEGORIES: { name: ItemCategory; subtitle: string }[] = [
  { name: 'Books', subtitle: 'Textbooks at student prices' },
  { name: 'Notes & Study Material', subtitle: 'Useful semester resources' },
  { name: 'College Essentials', subtitle: 'Calculators, lab coats, more' },
];

// Strictly sourced from Slide 21
export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'List an item',
    description: 'Upload book or college essential details and price.',
  },
  {
    step: '02',
    title: 'Discover items',
    description: 'Browse available listings from fellow students.',
  },
  {
    step: '03',
    title: 'Connect safely',
    description: 'View seller details and arrange a campus exchange.',
  },
  {
    step: '04',
    title: 'Save & reuse',
    description: 'Get affordable essentials and give used items a new life.',
  },
];

// Strictly sourced from Slides 4, 5, 6, 7
export const PROBLEM_DATA = {
  context: 'Students face high costs for college essentials, low resale value.',
  problem: 'Students struggle to find affordable books, while many useful old books remain unused on campus.',
  impact:
    'Students face higher expenses, sellers lose resale value, and reusable books are wasted instead of helping other learners.',
  problemBeingSolved:
    'Students face high costs, low resale value, unverified sellers, and inefficient peer-to-peer exchanges when buying or selling essential college items.',
  supportingData: 'Students face high costs for college essentials, low resale value.',
  supportingSource:
    'Wadhwani Foundation Industry Case Studies (Lesson 1.1 & 1.2) and student/campus observations',
  classification: [
    { label: 'Area', value: 'Business Services' },
    { label: 'Industry', value: 'Services' },
    { label: 'Domain', value: 'Human led Services' },
  ],
  analysis: [
    {
      title: 'Affected Stakeholders',
      description:
        'College students who need affordable books and students with old books they no longer use after semesters.',
    },
    {
      title: 'Impact on Stakeholders',
      description:
        'Students spend more on study materials, while unused books go to waste and sellers lose resale opportunities.',
    },
    {
      title: 'Root Causes',
      description:
        'High book prices, limited campus exchange options, lack of awareness, and difficulty finding nearby student buyers.',
    },
    {
      title: 'Personal / Team Connect',
      description:
        'As students, we understand the high cost of study materials and want to make books affordable and reusable for everyone.',
    },
  ],
};

// Strictly sourced from Slides 8, 9, 10, 11, 12, 13
export const CUSTOMER_DATA = {
  primarySegment: 'College students aged 18–25 years, studying in colleges/universities.',
  secondarySegment: 'College students',
  persona: {
    name: 'Sanket',
    age: '19 years',
    location: 'Suburban',
    profile: [
      { label: 'Education', value: 'High school pass out' },
      { label: 'Gender', value: 'Male' },
      { label: 'Occupation', value: 'Student' },
      { label: 'Interests / Hobbies', value: 'Sports and Fitness' },
      { label: 'Primary Source of Information', value: 'Social Media' },
      { label: 'Shopping Preference', value: 'Hybrid' },
      { label: 'Comfort with Technology', value: 'High' },
      { label: 'Favourite Social Media', value: 'YouTube' },
      { label: 'Favourite Offline Gathering Spots', value: 'Sports ground' },
    ],
  },
  jtbd: [
    {
      type: 'Functional JTBD',
      points: [
        'Find required textbooks and study materials at an affordable price.',
        'Borrow or rent books for only the period they are needed.',
        'Quickly find books from seniors or other students in the same college.',
        'As a senior student: Find juniors who need unused books and earn some money by renting out.',
      ],
    },
    {
      type: 'Emotional JTBD',
      points: [
        'Feel financially comfortable and less worried about the cost of books.',
        'Feel confident that I can access the study materials I need.',
        'Feel less stressed about finding required books before exams.',
        'Feel independent by managing educational expenses better.',
        'As a senior student: Feel useful by helping juniors.',
      ],
    },
    {
      type: 'Social JTBD',
      points: [
        'Be seen by peers as someone who is smart and financially responsible.',
        'Build connections with seniors and other students through sharing resources.',
        'Receive appreciation for helping others by lending or sharing books.',
        'As a senior student: Be recognized as helpful by supporting juniors with useful books.',
      ],
    },
  ],
  currentAlternatives: [
    'Buys new books from bookstores or online platforms.',
    'Purchases second-hand books from local bookshops or other students.',
    'Borrows books from friends, classmates, or seniors.',
    'Asks in college WhatsApp/Telegram groups if someone has the required book.',
    'Uses the college library to borrow.',
  ],
  gapsInAlternatives:
    'Existing solutions are fragmented, inconvenient, and often expensive. Students lack a single, reliable platform where they can easily find, rent, borrow, or exchange books directly with other students.',
  gootbValidation: {
    interviewees: [
      { name: 'Sanket', occupation: 'Student' },
      { name: 'Mihir', occupation: 'Student' },
      { name: 'Sujal', occupation: 'Student' },
    ],
    inPerson: 3,
    virtually: 10,
    totalInterviewed: 13,
    problemImportantCount: 11,
    dissatisfiedCount: 10,
  },
};

// Strictly sourced from Slides 14, 15, 16, 21, 22
export const SOLUTION_DATA = {
  solutionStatement:
    'CampusX is a campus-based marketplace where students can buy, sell, and exchange second-hand books and college essentials at affordable prices.',
  solutionFormat: 'Digital Service – E-commerce',
  keyFeatures: [
    'Student ID verification',
    'Product listings with photos and condition tags',
    'Search and categories',
    'Secure campus pickup',
    'Buyer-seller communication',
    'Ratings/reviews',
  ],
  uniqueness:
    'A campus-exclusive, verified peer-to-peer marketplace where students can safely buy, sell, and exchange items with other verified students, supported by condition tags and safe campus pickup.',
  coreTechnologies: [
    { layer: 'Frontend', tech: 'React.js' },
    { layer: 'Backend', tech: 'Node.js' },
    { layer: 'Database', tech: 'MySQL' },
    { layer: 'Hosting', tech: 'AWS' },
  ],
  benefits: [
    {
      title: 'Functional Benefits',
      description:
        'Students can buy affordable second-hand books, sell unused books, save money, and easily find study materials within their campus.',
    },
    {
      title: 'Emotional Benefits',
      description:
        'Students feel relaxed about book expenses, confident in saving money, and happy to reuse useful books.',
    },
    {
      title: 'Social Benefits',
      description:
        'Students build connections with fellow students, help others access affordable books, and encourage a sharing culture on campus.',
    },
    {
      title: 'Macro Benefits',
      description:
        "CampusX reduces book waste, lowers students' education expenses, encourages reuse, and supports a more affordable and sustainable campus community.",
    },
  ],
  prototypeValidation: {
    format: 'A digital app prototype showing campus book listings and exchanges.',
    included: 'Login, Browse, list, search, and contact students to buy or exchange books.',
    notIncludedInitially: 'Online payments, delivery tracking, and automated student verification.',
    usersEngaged: 10,
    likedOrLoved: 8,
    lovedFeedback: 'Affordable books, easy searching, and convenient campus book exchange.',
    dislikedFeedback: 'Limited listings, no online payments, and lack of verified student profiles.',
  },
};

// Strictly sourced from Slides 17, 18, 19, 23, 24, 25, 27, 28, 29
export const MARKET_AND_BUSINESS_DATA = {
  marketSize: {
    tam: { value: '₹5,000 crore', label: 'Total Addressable Market (TAM)', detail: "Annually – India's student market" },
    sam: { value: '₹250 crore', label: 'Serviceable Available Market (SAM)', detail: 'Annually – estimated market for students' },
    som: { value: '₹2,00,000', label: 'Serviceable Obtainable Market (SOM)', detail: 'In the first 2 years' },
    growthRate: '9.8% CAGR (2025–2029)',
    assumptions: 'College students in Maharashtra who buy, sell, or exchange used books through digital platforms.',
    source: 'IMARC Group',
  },
  competitorsSummary: {
    direct: 'Facebook Marketplace, OLX, Quikr',
    directGlobally: 'Uniloop, GimmeDat, DormShare, Cascade, and Grove',
    indirectGlobally: 'eBay, Vinted, Depop, Mercari, OfferUp, Gumtree, and Facebook Marketplace',
  },
  competitionAnalysis: [
    {
      name: 'OLX India',
      type: 'Indirect',
      strengths: 'Strong brand, wide reach',
      weaknesses: 'Not focused only on students',
    },
    {
      name: 'Clankart',
      type: 'Direct',
      strengths: 'Book-focused marketplace',
      weaknesses: 'CampusX can differentiate',
    },
    {
      name: 'Amazon Marketplace',
      type: 'Indirect',
      strengths: 'Strong brand, wide book selection',
      weaknesses: 'Delivery costs and waiting time',
    },
    {
      name: 'Chegg',
      type: 'Direct',
      strengths: 'Student-focused services',
      weaknesses: 'Limited focus on local campus',
    },
  ],
  whyBetter:
    'Campus-specific student marketplace for easy local book exchange. Affordable second-hand books that help students save money. Easy student-to-student contact for convenient buying and selling.',
  macroAnalysis: {
    favourable: [
      {
        area: 'Technology',
        description: 'The increasing use of smartphones, digital platforms, and online services among students.',
      },
      {
        area: 'Social',
        description: 'Growing awareness of sustainability and the circular economy is encouraging people to reuse and share.',
      },
    ],
    unfavourable: [
      {
        area: 'Politics',
        description: 'Not all students have reliable internet access or suitable digital devices (digital divide).',
      },
      {
        area: 'Social',
        description: 'The growing availability of digital learning resources and e-books could reduce demand for physical books.',
      },
    ],
    sources: [
      'Ministry of Education, Government of India — Annual Report 2024–25 / Digital Education resources',
      'Ministry of Education, Government of India — India Report on Digital Education',
      'University Grants Commission',
    ],
  },
  leanCanvas: {
    problem: 'Students struggle to find affordable books, while many useful old books remain unused on campus.',
    solution:
      'CampusX is a campus-based marketplace where students can buy, sell, and exchange second-hand books and college essentials at affordable prices.',
    keyMetrics: 'Active users, books listed, successful exchanges, repeat users, and revenue.',
    uvp: 'CampusX helps students save money by buying, selling, and exchanging books within their campus.',
    unfairAdvantage: 'Campus-focused student network enabling convenient, affordable, local book exchanges.',
    channels: 'Direct digital platform through a website or mobile app.',
    customerSegments: 'Primary Stakeholder: College students aged 18–25 years, studying in colleges/universities.',
    costStructure: 'Platform development, hosting, maintenance, marketing, and customer support.',
    revenueStreams: 'Marketplace Model, Commission Model',
  },
  gtmAndSales: {
    geographicFocus: 'MITAOE Alandi and nearby colleges in Pune, Maharashtra.',
    digitalMarketing: 'Instagram, WhatsApp groups, YouTube Shorts, SEO, and college social media pages.',
    physicalMarketing: 'College notice boards, flyers, student events, book fairs, and campus ambassadors.',
    marketingKpis: 'New users, app visits, books listed, completed exchanges, conversion rate, and customer acquisition cost.',
    competitorsGtm: 'OLX uses digital ads and social media; Amazon uses SEO, online ads, and email promotions.',
    gtmPartners: 'College clubs, student representatives, campus ambassadors, libraries, and local bookstores.',
    distributionChannels: 'Direct digital platform through a website or mobile app.',
    digitalSalesChannels: 'CampusX website/app, Instagram, WhatsApp Business, and college social media groups.',
    physicalSalesChannels: 'College campus stalls, student representatives, book fairs, and college events.',
    salesKpis: 'Track completed transactions, sales revenue, conversion rate, new users, and repeat purchases.',
    customerService: 'WhatsApp support, email, social media messages, and an in-app help section.',
    feedbackMethods: 'Google Forms surveys, customer ratings, feedback messages, and student interviews.',
  },
};

// Strictly sourced from Slides 20, 26, 30, 31, 32, 33, 34
export const FINANCIALS_DATA = {
  currency: 'Indian Rupee (INR)',
  chosenBusinessModel: 'Service Provider',
  primaryRevenueModel: 'Marketplace Model',
  secondaryRevenueModel: 'Commission Model',
  unitOfSale: 'Commission per successful transaction',
  commissionRatePercent: 5,
  startingTransactionsPerMonth: 150,
  monthlySalesGrowthPercent: 10,
  averageTransactionValue: 500,
  commissionPerAvgTransaction: 25,
  variableCostPerTransaction: 5,
  contributionPerAvgTransaction: 20,
  fixedOperatingCostPerMonth: 6000,
  year1PnL: {
    marketplaceCommissionRevenue: 80191,
    variableOperatingCosts: 16038,
    grossProfits: 64153,
    fixedOperatingCosts: 72000,
    totalExpenses: 88038,
    netIncomeLoss: -7847,
    breakEvenMonth: 'Month 9',
  },
  backOfEnvelope3Year: [
    { year: 'Year 1', revenues: 180000, expenses: 120000, profit: 59992 },
    { year: 'Year 2', revenues: 300000, expenses: 200000, profit: 100000 },
    { year: 'Year 3', revenues: 500000, expenses: 250000, profit: 250000 },
  ],
};

// Strictly sourced from Slides 3, 35, 36, 37, 38
export const ROADMAP_AND_TEAM_DATA = {
  viabilityIndex: '77.77%',
  strengths:
    'CampusX has a clear business idea that solves a common problem faced by college students. Our platform provides affordable second-hand books and college essentials through a campus-exclusive marketplace. Clear Target Audience: We are focusing on college students who regularly need affordable books and study materials.',
  areasOfImprovement: [
    {
      title: 'Student Verification',
      detail: 'We need a proper student verification system to build trust and prevent fake profiles.',
    },
    {
      title: 'Marketing',
      detail: 'We need to increase awareness through social media, college events, and campus ambassadors.',
    },
    {
      title: 'More Listings',
      detail: 'We need to attract more students to list books and essentials.',
    },
  ],
  nextSteps: [
    {
      timeline: 'Months 1–3',
      goal: 'Improve the existing CampusX prototype.',
      teamNeeded: '2 members',
      physicalResources: '2 Laptops',
      fundsNeeded: '₹25,000',
    },
    {
      timeline: 'Months 4–6',
      goal: 'Officially launch CampusX within MITAOE.',
      teamNeeded: '2 developers',
      physicalResources: 'Cloud host',
      fundsNeeded: '₹50,000',
    },
    {
      timeline: 'Months 7–9',
      goal: 'Expand CampusX to 3–5 nearby colleges.',
      teamNeeded: '5 ambassadors',
      physicalResources: 'Promotion',
      fundsNeeded: '₹75,000',
    },
    {
      timeline: 'Months 10–12',
      goal: 'Improve platform performance and security.',
      teamNeeded: '2 feedback',
      physicalResources: 'Workspace',
      fundsNeeded: '₹1,00,000',
    },
  ],
  team: [
    {
      name: 'Jeet Kedar',
      college: 'MIT AOE',
      major: 'IT',
      keySkills: 'Strategy development',
      role: 'CEO',
      keenToContinue: 'Yes',
    },
    {
      name: 'Pranav Wadekar',
      college: 'MIT AOE',
      major: 'IT',
      keySkills: 'Marketing',
      role: 'CMO, CTO',
      keenToContinue: 'Yes',
    },
  ],
  currentMentor: 'Prof. Parvati Bhadre',
  mentorsNeeded: 'Product development and app development',
};
