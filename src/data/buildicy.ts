export type VerticalId = "entro" | "buildtech" | "edutech" | "organization";

export type BusinessVertical = {
  id: VerticalId;
  index: string;
  name: string;
  shortTag: string;
  headline: string;
  summary: string;
  problemAddressed: string;
  ecosystemRole: string;
  highlights: string[];
  destinationLabel: string;
  destinationHref: string;
  isExternal?: boolean;
  footnote?: string;
};

export type ProductItem = {
  id: string;
  index: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  logo?: string;
  icon?: string;
  href?: string;
  statusLabel: string;
};

export type CapabilityArea = {
  index: string;
  title: string;
  shortTitle: string;
  summary: string;
  engineeringFocus: string[];
};

export type ApproachPrinciple = {
  index: string;
  title: string;
  description: string;
};

export type MilestoneItem = {
  id: string;
  category: string;
  metric: string;
  title: string;
  summary: string;
  verifiedContext: string;
};

export type InsightArticle = {
  slug: string;
  category: "Announcements" | "Products" | "Education" | "Engineering";
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  body: string[];
};

export type LeadershipMember = {
  name: string;
  role: string;
  focus: string;
  bio: string;
};

export const SITE_META = {
  name: "Buildicy",
  domain: "https://buildicy.com",
  portfolioUrl: "https://portfolio.buildicy.com",
  entroUrl: "https://entro.buildicy.com",
  edtechUrl: "https://edtech.buildicy.com",
  orgUrl: "https://org.buildicy.com",
  emailGeneral: "hello@buildicy.com",
  emailPartnerships: "hello@buildicy.com",
  tagline: "AI-powered products, intelligent systems & software solutions.",
};

export const MAIN_NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/founders", label: "Founders" },
  { to: "/#what-we-build", label: "What We Build" },
  { to: "/verticals", label: "Our Verticals" },
  { to: "/work", label: "Our Work" },
  { to: "/insights", label: "Insights" },
  { to: "/contact", label: "Contact" },
] as const;

export const BUSINESS_VERTICALS: BusinessVertical[] = [
  {
    id: "entro",
    index: "01",
    name: "AI Growth Systems",
    shortTag: "OUR AI PRODUCT · ENTRO",
    headline: "Grow and convert incoming enquiries.",
    summary:
      "Buildicy's own AI-powered business growth platform. It helps businesses manage incoming enquiries, qualify leads, automate follow-ups, recover missed opportunities, and convert more enquiries into customers.",
    problemAddressed:
      "Businesses lose high-intent enquiries when responses are delayed or follow-ups are fragmented.",
    ecosystemRole:
      "Operates as Buildicy's AI Growth Systems product with Starter, Growth, and Scale packages.",
    highlights: [
      "Starter — core enquiry capture and structured lead qualification",
      "Growth — automated follow-ups and missed-opportunity recovery",
      "Scale — full-funnel AI conversion workflows at entro.buildicy.com",
    ],
    destinationLabel: "Explore AI Growth Systems",
    destinationHref: "/verticals/ai-growth-systems",
  },
  {
    id: "buildtech",
    index: "02",
    name: "Custom Software",
    shortTag: "WE BUILD DIGITAL PRODUCTS · BUILDTECH",
    headline: "Build software tailored to your business.",
    summary:
      "We design, develop, and deliver custom software tailored to a business's requirements—from internal ERP and CRM platforms to customer-facing web and mobile applications.",
    problemAddressed:
      "Businesses outgrow off-the-shelf templates and need dependable, custom-engineered software built around real operations.",
    ecosystemRole:
      "Core custom software development vertical delivering ERP, CRM, web, mobile, and business management systems.",
    highlights: [
      "ERP development & CRM development",
      "Custom web applications & mobile application development",
      "Business management systems & custom software solutions",
    ],
    destinationLabel: "Explore Custom Software",
    destinationHref: "/verticals/custom-software",
  },
  {
    id: "edutech",
    index: "03",
    name: "EduTech",
    shortTag: "EDUCATION & TECHNOLOGY LEARNING",
    headline: "Learn AI, coding, and emerging technology.",
    summary:
      "We bring practical technology education to students through structured programs, workshops, and online classes.",
    problemAddressed:
      "Students and institutions face a widening gap between academic theory and practical, industry-ready AI and coding skills.",
    ecosystemRole:
      "Connects Buildicy's engineering culture with colleges and school students—proven through collaboration with Kumaraguru College.",
    highlights: [
      "AI technology programs for college students & Kumaraguru College collaboration",
      "Online coding classes for school students in grades 8–12",
      "Practical AI, emerging technology education & student skill development",
    ],
    destinationLabel: "Explore EduTech",
    destinationHref: "/verticals/edutech",
  },
  {
    id: "organization",
    index: "04",
    name: "Dedicated Teams",
    shortTag: "YOUR EXTENDED TECHNOLOGY TEAM",
    headline: "Get a dedicated development team to build your idea.",
    summary:
      "Organizations and founders may have an idea, product vision, or project without their own development team. Buildicy provides a dedicated development team that works as an extension of their organization to plan, build, and deliver the product.",
    problemAddressed:
      "Founders and organizations need reliable, full-stack engineering capacity without the overhead of recruiting from scratch.",
    ecosystemRole:
      "Provides dedicated developers, full-stack teams, product delivery from idea to execution, and ongoing technical support.",
    highlights: [
      "Dedicated developers & full-stack development teams",
      "Backend, frontend & mobile application engineering",
      "Product development from idea to execution with ongoing technical support",
    ],
    destinationLabel: "Explore Dedicated Teams",
    destinationHref: "/verticals/dedicated-teams",
  },
];

export const BUILDICY_PRODUCTS: ProductItem[] = [
  {
    id: "oru-box",
    index: "01",
    name: "Oru Box",
    category: "BUILDICY PRODUCT",
    tagline: "Independent product under the Buildicy ecosystem.",
    description:
      "Built within Buildicy's product ecosystem to deliver a focused, standalone digital solution.",
    logo: "/images/products/orubox-wordmark.webp",
    icon: "/images/products/orubox-icon.webp",
    statusLabel: "Buildicy Ecosystem Product",
  },
  {
    id: "markee",
    index: "02",
    name: "Markee",
    category: "BUILDICY PRODUCT",
    tagline: "Independent product under the Buildicy ecosystem.",
    description:
      "Developed under Buildicy as a dedicated technology product with its own focused identity.",
    logo: "/images/products/markee.svg",
    statusLabel: "Buildicy Ecosystem Product",
  },
  {
    id: "bizzbrain",
    index: "03",
    name: "BizzBrain",
    category: "AI & BUSINESS SYSTEM",
    tagline: "Intelligent business-focused product within Buildicy.",
    description:
      "Part of Buildicy's AI-powered product portfolio designed around practical business intelligence and systems.",
    logo: "/images/products/bizzbrain.svg",
    statusLabel: "Buildicy Ecosystem Product",
  },
  {
    id: "neighbor",
    index: "04",
    name: "Neighbor",
    category: "BUILDICY PRODUCT",
    tagline: "Independent product under the Buildicy ecosystem.",
    description:
      "A standalone product initiative developed and supported under the Buildicy parent brand.",
    logo: "/images/products/neibour.svg",
    statusLabel: "Buildicy Ecosystem Product",
  },
  {
    id: "ai-voice-crm",
    index: "05",
    name: "AI Voice CRM",
    category: "AI VOICE & CRM SYSTEM",
    tagline: "Voice-enabled AI customer relationship system.",
    description:
      "An AI-powered voice and CRM product built under Buildicy's intelligent systems portfolio.",
    logo: "/images/products/ai-voice-crm.svg",
    statusLabel: "Buildicy Ecosystem Product",
  },
];

export const ECOSYSTEM_NODES = [
  {
    tag: "AI GROWTH SYSTEM",
    title: "ENTRO",
    desc: "AI Growth System for intelligent enquiry management & growth.",
    href: "https://entro.buildicy.com",
    external: true,
  },
  {
    tag: "ENGINEERING",
    title: "BuildTech",
    desc: "Custom software, digital platforms & backend systems.",
    href: "/verticals#buildtech",
  },
  {
    tag: "ENTERPRISE",
    title: "Organization",
    desc: "Technology initiatives for institutions & enterprises.",
    href: "/verticals#organization",
  },
  {
    tag: "EDUCATION",
    title: "EduTech",
    desc: "AI Skill Hub & student training (600+ students).",
    href: "/verticals#edutech",
  },
  {
    tag: "PROOF OF WORK",
    title: "Portfolio",
    desc: "Custom software projects, client work & digital marketing.",
    href: "https://portfolio.buildicy.com",
    external: true,
  },
];

export const CAPABILITY_AREAS: CapabilityArea[] = [
  {
    index: "01",
    title: "AI-Powered Products & Intelligent Systems",
    shortTitle: "AI-Powered Products",
    summary:
      "Applied artificial intelligence engineered into independent products and intelligent systems — focused on reliability, measurable outcomes, and clear human oversight.",
    engineeringFocus: [
      "Standalone AI product engineering across the Buildicy portfolio",
      "LLM-assisted and voice-enabled workflows with clear guardrails",
      "Decision support and operational intelligence layers",
    ],
  },
  {
    index: "02",
    title: "Custom Software & Digital Platforms",
    shortTitle: "Custom Software & Platforms",
    summary:
      "End-to-end web platforms, customer portals, and bespoke software systems designed around the exact workflows of the businesses that use them.",
    engineeringFocus: [
      "Modern TypeScript and React-based web architectures",
      "Multi-role portals, dashboards, and internal tools",
      "Accessible, responsive, high-speed interfaces",
    ],
  },
  {
    index: "03",
    title: "Business Workflow Automation",
    shortTitle: "Workflow Automation",
    summary:
      "Replacing repetitive manual coordination with structured, auditable automations delivered through ENTRO and BuildTech.",
    engineeringFocus: [
      "CRM, voice, messaging, and operational pipeline integration",
      "Automated notifications, scheduling, and data sync",
      "Reduced operational friction without rigid lock-in",
    ],
  },
  {
    index: "04",
    title: "Backend & Infrastructure Engineering",
    shortTitle: "Backend & Infrastructure",
    summary:
      "Dependable APIs, data models, and cloud-ready backend foundations engineered to support growing products and multi-vertical scale.",
    engineeringFocus: [
      "Structured API design and relational data architecture",
      "Authentication, role-based access, and security hygiene",
      "Observability, performance optimization, and uptime",
    ],
  },
  {
    index: "05",
    title: "Organization-Focused Technology",
    shortTitle: "Organization Technology",
    summary:
      "Systems built for institutions and enterprises that need unified visibility, structured governance, and dependable digital infrastructure.",
    engineeringFocus: [
      "Institutional portals and administrative workflows",
      "Cross-team data visibility and operational reporting",
      "Scalable architecture aligned with organizational growth",
    ],
  },
  {
    index: "06",
    title: "Education Technology Initiatives",
    shortTitle: "Education Technology",
    summary:
      "Practical AI and software training programmes, curriculum frameworks, and the AI Skill Hub model built for academic institutions.",
    engineeringFocus: [
      "Hands-on AI and software engineering workshops",
      "Institutional AI Skill Hub deployment frameworks",
      "Large-cohort student training (600+ students at Kumaraguru Institution)",
    ],
  },
  {
    index: "07",
    title: "Digital Marketing & Growth Campaigns",
    shortTitle: "Digital Marketing",
    summary:
      "Performance-oriented digital marketing, brand positioning, and conversion-focused campaigns aligned with our client delivery and ENTRO growth systems.",
    engineeringFocus: [
      "SEO foundations, search visibility, and organic growth strategy",
      "Campaign landing pages, conversion tracking, and analytics",
      "Brand storytelling and multi-channel digital presence",
    ],
  },
];

export const APPROACH_PRINCIPLES: ApproachPrinciple[] = [
  {
    index: "01",
    title: "Understand Real-World Problems First",
    description:
      "We start by mapping the actual operational bottleneck—whether in business workflows, organizational systems, or education—before writing a single line of code.",
  },
  {
    index: "02",
    title: "Engineer Practical Solutions",
    description:
      "We avoid over-engineered complexity. Every product, automation, and platform is designed to be usable, maintainable, and directly tied to real operational value.",
  },
  {
    index: "03",
    title: "Build Scalable Technology",
    description:
      "From clean data models to modular frontend and backend architectures, our systems are built to grow alongside the organizations and products that depend on them.",
  },
  {
    index: "04",
    title: "Apply AI Where It Creates Meaningful Value",
    description:
      "We do not add AI for decoration. Through ENTRO and our product ecosystem, we integrate intelligence where it genuinely improves speed, clarity, or capability.",
  },
  {
    index: "05",
    title: "Continuously Improve Products & Systems",
    description:
      "Shipping is the starting point. We refine our products, training programmes, and engineering systems through real-world feedback and measurable usage.",
  },
];

export const APPROACH_MARQUEE_ROWS = [
  ["ENTRO AI GROWTH SYSTEM", "ORU BOX · MARKEE", "BIZZBRAIN · NEIGHBOR", "AI VOICE CRM"],
  ["BUILDTECH PLATFORMS", "ORGANIZATION TECH", "EDUTECH & SKILL HUB", "INTELLIGENT SYSTEMS"],
  ["600 STUDENTS TRAINED", "KUMARAGURU INSTITUTION", "BUILT TO SCALE", "CONTINUOUS ITERATION"],
  ["PURPLE · BLACK · WHITE", "BUILDICY ECOSYSTEM", "PORTFOLIO.BUILDICY.COM", "SHIPPED WITH CLARITY"],
];

export const VERIFIED_MILESTONES: MilestoneItem[] = [
  {
    id: "kumaraguru-institution",
    category: "EDUTECH · INSTITUTIONAL TRAINING",
    metric: "600+",
    title: "Kumaraguru Institution Student Training Programme",
    summary:
      "Delivered structured, hands-on technology and AI training for 600 students at Kumaraguru Institution — bridging academic learning with practical digital and AI capabilities.",
    verifiedContext: "Verified institutional training initiative under Buildicy EduTech.",
  },
  {
    id: "entro-agency",
    category: "AI GROWTH SYSTEM",
    metric: "ENTRO",
    title: "AI Growth System",
    summary:
      "Architected ENTRO as Buildicy's AI Growth System, bringing intelligent enquiry management, applied AI engineering, and growth automation to businesses.",
    verifiedContext: "AI Growth System · entro.buildicy.com",
  },
  {
    id: "client-portfolio",
    category: "BUILDTECH · CLIENT DELIVERY",
    metric: "PORTFOLIO",
    title: "Custom Software, Client Work & Digital Marketing",
    summary:
      "Delivered custom software projects, web platforms, and digital marketing engagements — showcased in full detail on our dedicated portfolio hub.",
    verifiedContext: "Live project showcase at portfolio.buildicy.com",
  },
];

export const LEADERSHIP_TEAM: LeadershipMember[] = [
  {
    name: "Buildicy Founding Leadership",
    role: "Product Architecture & Company Direction",
    focus: "Corporate Strategy · Product Ecosystem · ENTRO",
    bio: "Guiding Buildicy as the parent technology company building AI-powered products (Oru Box, Markee, BizzBrain, Neighbor, AI Voice CRM), custom software systems, and institutional initiatives.",
  },
  {
    name: "Engineering & AI Systems Lead",
    role: "ENTRO & BuildTech",
    focus: "AI Engineering · Custom Software · Automation",
    bio: "Overseeing technical architecture, intelligent systems engineering under ENTRO, and scalable software delivery across BuildTech and Organization Solutions.",
  },
  {
    name: "Education & Institutional Lead",
    role: "EduTech & AI Skill Hub",
    focus: "Student Training · Institutional Partnerships",
    bio: "Leading academic collaborations, curriculum design, and large-scale student training programmes including the 600-student engagement at Kumaraguru Institution.",
  },
];

export const INSIGHTS_ARTICLES: InsightArticle[] = [
  {
    slug: "buildicy-corporate-ecosystem",
    category: "Announcements",
    date: "2026",
    readTime: "3 min read",
    title: "Establishing Buildicy as a Parent Technology Company",
    excerpt:
      "How Buildicy structures its independent products, ENTRO AI agency identity, custom engineering, organizational systems, and EduTech under one corporate identity.",
    body: [
      "Buildicy was founded with a clear conviction: technology should solve real operational problems rather than exist as disconnected services.",
      "As the parent technology company, Buildicy houses independent products — including Oru Box, Markee, BizzBrain, Neighbor, and AI Voice CRM — alongside ENTRO as our AI technology agency identity, BuildTech for custom software, Organization Solutions for enterprise and institutional systems, and EduTech for practical AI education.",
      "Together with portfolio.buildicy.com as our live proof-of-work showcase, buildicy.com serves as the central digital identity connecting partners, businesses, and institutions to the right team.",
    ],
  },
  {
    slug: "kumaraguru-institution-600-students",
    category: "Education",
    date: "2026",
    readTime: "4 min read",
    title: "Training 600 Students at Kumaraguru Institution: Lessons from the Field",
    excerpt:
      "Reflections from delivering practical AI and technology training to 600 students — and how it shapes our AI Skill Hub initiative.",
    body: [
      "At Kumaraguru Institution, Buildicy EduTech worked directly with 600 students to build practical fluency in modern technology and applied AI workflows.",
      "Working at that scale reinforced a core principle: students need structured frameworks, real-world problem framing, and hands-on exposure to how modern software and AI tools operate in industry.",
      "Those insights directly inform Buildicy's AI Skill Hub concept, designed to help academic institutions establish continuous, industry-aligned AI and engineering readiness.",
    ],
  },
  {
    slug: "entro-ai-technology-agency",
    category: "Products",
    date: "2026",
    readTime: "3 min read",
    title: "Introducing ENTRO: Buildicy's AI Technology Agency Identity",
    excerpt:
      "How ENTRO brings applied AI engineering, intelligent systems, and automation capabilities to forward-looking organizations.",
    body: [
      "Businesses exploring artificial intelligence often struggle to bridge the gap between experimentation and reliable production systems.",
      "ENTRO operates as Buildicy's dedicated AI technology agency identity at entro.buildicy.com — combining applied AI engineering, intelligent systems design, and workflow automation into dependable implementations.",
    ],
  },
  {
    slug: "practical-ai-engineering-philosophy",
    category: "Engineering",
    date: "2026",
    readTime: "4 min read",
    title: "Applying AI Where It Creates Meaningful Value",
    excerpt:
      "Our engineering approach to building dependable, scalable systems without unnecessary AI hype.",
    body: [
      "Every technology wave tempts teams to bolt new capabilities onto every surface regardless of whether they help the end user. At Buildicy, we start with the workflow, identify the friction, and apply AI only where it measurably improves speed, clarity, or capability.",
      "Reliable products depend on fundamentals first—clean data structures, predictable APIs, thoughtful UX, and clear failure handling. Intelligence layers work best when built on top of solid engineering.",
    ],
  },
];

export const CONTACT_ROUTES = [
  {
    value: "business",
    label: "Business Enquiries",
    description: "Custom software, digital platforms, and technology delivery with BuildTech.",
  },
  {
    value: "entro",
    label: "AI Engineering & Automation (ENTRO)",
    description: "Intelligent systems, AI engineering, and automation via entro.buildicy.com.",
  },
  {
    value: "partnerships",
    label: "Technology & Product Partnerships",
    description: "Strategic alliances, product collaborations, and ecosystem partnerships.",
  },
  {
    value: "institutional",
    label: "Institutional Collaborations",
    description: "EduTech training programmes, AI Skill Hub, and academic partnerships.",
  },
  {
    value: "general",
    label: "General Company Communication",
    description: "Corporate enquiries and general correspondence with Buildicy.",
  },
] as const;
