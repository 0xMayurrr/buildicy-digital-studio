export type LocationHub = {
  slug: string;
  city: string;
  state: string;
  regionLabel: string;
  isHq?: boolean;
  title: string;
  headline: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  intro: string;
  industries: string[];
  services: Array<{
    title: string;
    description: string;
    href:
      | "/verticals/ai-growth-systems"
      | "/verticals/custom-software"
      | "/verticals/dedicated-teams"
      | "/verticals/edutech";
  }>;
  highlights: string[];
  faqs: Array<{ question: string; answer: string }>;
};

export const LOCATION_HUBS: LocationHub[] = [
  {
    slug: "coimbatore",
    city: "Coimbatore",
    state: "Tamil Nadu",
    regionLabel: "HEADQUARTERS · TAMIL NADU",
    isHq: true,
    title: "AI Growth Systems & Software Development in Coimbatore",
    headline: "Built in Coimbatore. Scaling across India.",
    metaTitle:
      "AI & Software Development Company in Coimbatore | Buildicy HQ",
    metaDescription:
      "Buildicy is headquartered in Coimbatore, Tamil Nadu. We build ENTRO AI Growth Systems, custom ERP/CRM software, web & mobile apps, dedicated engineering teams, and AI EduTech programs (600+ trained at Kumaraguru Institution).",
    keywords:
      "AI company in Coimbatore, software development company in Coimbatore, custom ERP CRM Coimbatore, web development company Coimbatore, AI automation Coimbatore, digital marketing agency Coimbatore, coding classes Coimbatore, Kumaraguru AI workshop, Buildicy HQ",
    intro:
      "Headquartered in Coimbatore, Tamil Nadu, Buildicy partners with local manufacturers, SMEs, colleges, and fast-growing startups to ship AI-powered enquiry systems, custom business software, and hands-on AI education.",
    industries: [
      "Manufacturing & Textiles",
      "Higher Education & Schools",
      "Healthcare & Clinics",
      "Retail & D2C Brands",
      "Real Estate & Builders",
      "SaaS & Local Startups",
    ],
    services: [
      {
        title: "ENTRO — AI Growth Systems",
        description:
          "Automate incoming WhatsApp/web enquiries, qualify leads, run follow-ups, and recover missed revenue for Coimbatore businesses.",
        href: "/verticals/ai-growth-systems",
      },
      {
        title: "Custom Software & ERP/CRM (BuildTech)",
        description:
          "Tailored ERP, inventory, billing, CRM, web platforms, and mobile apps engineered for operational speed.",
        href: "/verticals/custom-software",
      },
      {
        title: "EduTech & College AI Workshops",
        description:
          "Structured AI & coding programs — proven with 600+ students trained in collaboration with Kumaraguru Institution.",
        href: "/verticals/edutech",
      },
      {
        title: "Dedicated Development Teams",
        description:
          "Full-stack, frontend, backend, and mobile engineers working directly with your Coimbatore leadership team.",
        href: "/verticals/dedicated-teams",
      },
    ],
    highlights: [
      "HQ in Coimbatore, Tamil Nadu (founded February 2026)",
      "600+ students trained with Kumaraguru Institution",
      "Local in-person discovery with Pan-India engineering delivery",
    ],
    faqs: [
      {
        question: "Where in Tamil Nadu is Buildicy located?",
        answer:
          "Buildicy is headquartered in Coimbatore, Tamil Nadu, India, and collaborates with organizations across Tamil Nadu and Pan-India.",
      },
      {
        question: "Can Coimbatore colleges book AI & coding workshops?",
        answer:
          "Yes. Buildicy EduTech conducts structured AI and technology programs for colleges in Coimbatore — including our collaboration training 600+ students at Kumaraguru Institution — as well as online Grades 8–12 coding classes.",
      },
    ],
  },
  {
    slug: "chennai",
    city: "Chennai",
    state: "Tamil Nadu",
    regionLabel: "TAMIL NADU HUB",
    title: "AI Automation & Custom Software Company for Chennai",
    headline: "Intelligent software systems for Chennai enterprises.",
    metaTitle: "AI & Custom Software Company Serving Chennai | Buildicy",
    metaDescription:
      "Buildicy delivers ENTRO AI Growth Systems, custom ERP/CRM software, web & mobile applications, and dedicated engineering teams for startups and enterprises in Chennai, Tamil Nadu.",
    keywords:
      "AI automation Chennai, software development company Chennai, custom ERP CRM Chennai, dedicated developers Chennai, SaaS engineering partner Tamil Nadu, ENTRO AI Growth Systems Chennai, Buildicy Chennai",
    intro:
      "From our Coimbatore headquarters in Tamil Nadu, Buildicy works closely with Chennai SaaS companies, automotive suppliers, healthcare providers, and growing businesses to automate lead conversion and ship reliable custom software.",
    industries: [
      "Enterprise SaaS",
      "Automotive & Logistics",
      "Healthcare & Diagnostics",
      "Education & EdTech",
      "Financial Services",
      "Hospitality & Real Estate",
    ],
    services: [
      {
        title: "AI Growth Systems (ENTRO)",
        description:
          "High-intent enquiry management, lead qualification, and automated follow-ups built for competitive Chennai markets.",
        href: "/verticals/ai-growth-systems",
      },
      {
        title: "Custom Software Development",
        description:
          "Scalable ERP, CRM, portals, and full-stack web/mobile applications built to match your workflows.",
        href: "/verticals/custom-software",
      },
      {
        title: "Dedicated Engineering Teams",
        description:
          "Extend your Chennai product team with reliable full-stack, backend, frontend, and mobile developers.",
        href: "/verticals/dedicated-teams",
      },
      {
        title: "EduTech Programs",
        description:
          "Practical AI and coding workshops for Chennai colleges and online Grades 8–12 student programs.",
        href: "/verticals/edutech",
      },
    ],
    highlights: [
      "Same-state Tamil Nadu collaboration (English & Tamil)",
      "Fast remote sprints with optional on-site discovery",
      "End-to-end delivery from architecture to deployment",
    ],
    faqs: [
      {
        question: "Does Buildicy work with businesses and colleges in Chennai?",
        answer:
          "Yes. We serve Chennai startups, enterprises, and educational institutions remotely with same-time-zone Tamil Nadu support and optional on-site workshops.",
      },
    ],
  },
  {
    slug: "bengaluru",
    city: "Bengaluru",
    state: "Karnataka",
    regionLabel: "SOUTH INDIA TECH HUB",
    title: "Dedicated Teams & AI Product Engineering for Bengaluru",
    headline: "Shipping AI products & teams for Bengaluru startups.",
    metaTitle: "AI Product & Dedicated Engineering Teams for Bengaluru | Buildicy",
    metaDescription:
      "Partner with Buildicy for dedicated full-stack developers, AI Growth Systems (ENTRO), custom SaaS platforms, and rapid MVP engineering for Bengaluru startups and enterprises.",
    keywords:
      "dedicated development team Bengaluru, AI product development Bangalore, custom software development Bengaluru, startup engineering partner Bangalore, AI Voice CRM India, Buildicy Bengaluru",
    intro:
      "Buildicy supports Bengaluru founders, product teams, and growing companies with nimble dedicated engineering pods, AI enquiry automation, and custom software — combining strong engineering rigor with cost-effective Tamil Nadu delivery.",
    industries: [
      "AI & B2B SaaS Startups",
      "Fintech & Payments",
      "D2C & E-Commerce",
      "HealthTech & MedTech",
      "Developer Tools",
      "Cloud & Marketplaces",
    ],
    services: [
      {
        title: "Dedicated Development Teams",
        description:
          "Spin up full-stack, React/Node/TypeScript, and mobile engineering capacity aligned to your product roadmap.",
        href: "/verticals/dedicated-teams",
      },
      {
        title: "AI Growth Systems (ENTRO)",
        description:
          "Convert inbound demo requests, website leads, and missed enquiries automatically with AI workflows.",
        href: "/verticals/ai-growth-systems",
      },
      {
        title: "Custom Software & MVPs",
        description:
          "Launch investor-ready web apps, internal dashboards, and custom CRM/ERP software fast.",
        href: "/verticals/custom-software",
      },
      {
        title: "EduTech & Campus AI Tracks",
        description:
          "Hands-on AI bootcamps and coding tracks tailored for institutions and Grades 8–12 learners.",
        href: "/verticals/edutech",
      },
    ],
    highlights: [
      "Overlapping IST sprints with Bengaluru startup speed",
      "Experienced across AI agents, TypeScript, React, and scalable cloud apps",
      "Direct founder-level engineering accountability",
    ],
    faqs: [
      {
        question: "Why do Bengaluru startups hire Buildicy from Coimbatore?",
        answer:
          "Founders get fast, direct collaboration in IST with full-stack engineering quality, agile product delivery, and sustainable team economics.",
      },
    ],
  },
  {
    slug: "hyderabad",
    city: "Hyderabad",
    state: "Telangana",
    regionLabel: "TELANGANA HUB",
    title: "AI Automation & Custom Software for Hyderabad",
    headline: "Scalable AI & software engineering for Hyderabad.",
    metaTitle: "Custom Software & AI Automation Serving Hyderabad | Buildicy",
    metaDescription:
      "Buildicy builds custom ERP/CRM software, web & mobile applications, ENTRO AI Growth Systems, and dedicated development teams for organizations in Hyderabad, Telangana.",
    keywords:
      "software development company Hyderabad, AI automation Hyderabad, custom ERP CRM Hyderabad, dedicated developers Telangana, web application development Hyderabad, Buildicy Hyderabad",
    intro:
      "Buildicy partners with Hyderabad enterprises, pharma/healthcare organizations, real estate leaders, and tech founders to automate enquiry pipelines and deliver dependable custom software systems.",
    industries: [
      "IT & Cloud Services",
      "Pharma & Life Sciences",
      "Real Estate & Infrastructure",
      "Healthcare Networks",
      "Education & Coaching",
      "E-Commerce & Retail",
    ],
    services: [
      {
        title: "AI Growth Systems (ENTRO)",
        description:
          "Never miss a high-value lead — automate enquiry routing, qualification, and follow-ups at scale.",
        href: "/verticals/ai-growth-systems",
      },
      {
        title: "Custom Software (BuildTech)",
        description:
          "Custom business management systems, ERP, CRM, and enterprise web/mobile applications.",
        href: "/verticals/custom-software",
      },
      {
        title: "Dedicated Development Teams",
        description:
          "Plug-in engineering talent for sustained product development, APIs, and ongoing maintenance.",
        href: "/verticals/dedicated-teams",
      },
      {
        title: "Buildicy EduTech",
        description:
          "Structured AI literacy and coding programs for colleges and school learners (Grades 8–12).",
        href: "/verticals/edutech",
      },
    ],
    highlights: [
      "Remote-first agile delivery across IST",
      "Security-hardened, scalable web & API architectures",
      "Transparent milestone-driven execution",
    ],
    faqs: [
      {
        question: "What software services does Buildicy provide in Hyderabad?",
        answer:
          "We deliver ENTRO AI Growth Systems, custom ERP/CRM software, web and mobile apps, dedicated engineering teams, and online EduTech programs.",
      },
    ],
  },
  {
    slug: "mumbai",
    city: "Mumbai",
    state: "Maharashtra",
    regionLabel: "WEST INDIA HUB",
    title: "AI Growth Systems & Custom Software for Mumbai",
    headline: "Built for high-velocity Mumbai businesses.",
    metaTitle: "AI Growth Systems & Custom Software for Mumbai | Buildicy",
    metaDescription:
      "Grow faster in Mumbai with Buildicy's ENTRO AI Growth Systems, custom web & mobile apps, CRM/ERP systems, and dedicated engineering teams serving Maharashtra and Pan-India.",
    keywords:
      "AI Growth Systems Mumbai, software development company Mumbai, lead conversion AI Mumbai, custom CRM ERP Mumbai, dedicated developers Maharashtra, digital solutions Mumbai, Buildicy Mumbai",
    intro:
      "In fast-moving Mumbai markets, response speed wins deals. Buildicy helps Mumbai agencies, D2C brands, fintech teams, and real estate businesses capture and convert enquiries automatically while shipping resilient custom software.",
    industries: [
      "Fintech & BFSI",
      "D2C & Consumer Brands",
      "Real Estate & Luxury Retail",
      "Media & Creative Agencies",
      "Logistics & Supply Chain",
      "Professional Services",
    ],
    services: [
      {
        title: "ENTRO — AI Growth Systems",
        description:
          "Turn high-volume inbound enquiries into booked calls and paying customers with 24/7 AI follow-ups.",
        href: "/verticals/ai-growth-systems",
      },
      {
        title: "Custom Software & Portals",
        description:
          "Bespoke CRM, ERP, client portals, and high-converting web platforms built for performance.",
        href: "/verticals/custom-software",
      },
      {
        title: "Dedicated Engineering Teams",
        description:
          "Reliable remote engineering teams scaling your frontend, backend, and mobile delivery.",
        href: "/verticals/dedicated-teams",
      },
      {
        title: "EduTech Programs",
        description:
          "Practical online AI and coding education for students across Maharashtra (Grades 8–12 & college).",
        href: "/verticals/edutech",
      },
    ],
    highlights: [
      "Built for high-volume enquiry response & conversion",
      "Performance-tuned SEO-ready web engineering",
      "Dedicated communication and transparent sprint reporting",
    ],
    faqs: [
      {
        question: "How does ENTRO help Mumbai businesses convert more leads?",
        answer:
          "ENTRO captures incoming enquiries, qualifies intent, automates timely follow-ups, and recovers missed opportunities so teams close faster.",
      },
    ],
  },
  {
    slug: "pune",
    city: "Pune",
    state: "Maharashtra",
    regionLabel: "MAHARASHTRA HUB",
    title: "Custom Software & Dedicated Teams for Pune",
    headline: "Engineering precision for Pune businesses & startups.",
    metaTitle: "Custom Software & AI Automation Serving Pune | Buildicy",
    metaDescription:
      "Buildicy delivers custom ERP/CRM software, ENTRO AI Growth Systems, web apps, and dedicated engineering teams for manufacturing, SaaS, and education teams in Pune.",
    keywords:
      "custom software development Pune, AI automation Pune, ERP CRM development Pune, dedicated developers Pune, EduTech coding programs Pune, Buildicy Pune",
    intro:
      "From industrial automation and custom ERP to AI lead systems and college workshops, Buildicy partners with Pune manufacturers, SaaS teams, and educational institutions remotely across India.",
    industries: [
      "Automotive & Manufacturing",
      "B2B SaaS & IT",
      "Education & Universities",
      "Healthcare Tech",
      "E-Commerce",
      "SME Operations",
    ],
    services: [
      {
        title: "Custom Software (BuildTech)",
        description:
          "Tailored ERP, CRM, operations dashboards, and custom web/mobile applications.",
        href: "/verticals/custom-software",
      },
      {
        title: "AI Growth Systems (ENTRO)",
        description:
          "Smart enquiry management and automated follow-up workflows for B2B and B2C sales.",
        href: "/verticals/ai-growth-systems",
      },
      {
        title: "Dedicated Development Teams",
        description:
          "Extended full-stack, backend, frontend, and mobile teams integrated with your roadmap.",
        href: "/verticals/dedicated-teams",
      },
      {
        title: "EduTech Programs",
        description:
          "Hands-on AI & coding training designed for engineering colleges and school learners.",
        href: "/verticals/edutech",
      },
    ],
    highlights: [
      "Strong fit for manufacturing & B2B software workflows",
      "Flexible dedicated team engagement models",
      "Fast turnaround with modern React/TypeScript/AI stack",
    ],
    faqs: [
      {
        question: "Can Pune manufacturers build custom ERP/CRM software with Buildicy?",
        answer:
          "Yes. BuildTech specializes in tailored ERP, CRM, inventory, and internal workflow platforms built around your exact operations.",
      },
    ],
  },
  {
    slug: "delhi-ncr",
    city: "Delhi NCR",
    state: "Delhi, Noida & Gurugram",
    regionLabel: "NORTH INDIA HUB",
    title: "AI Growth Systems & Software Development for Delhi NCR",
    headline: "Powering digital growth across Delhi, Noida & Gurugram.",
    metaTitle: "AI & Software Development Serving Delhi NCR | Buildicy",
    metaDescription:
      "Buildicy helps businesses across New Delhi, Noida, and Gurugram automate leads with ENTRO AI Growth Systems, build custom software/ERP/CRM, and hire dedicated developer teams.",
    keywords:
      "AI automation Delhi NCR, software development company Noida, custom software Gurugram, ENTRO AI Growth Systems Delhi, dedicated developers India, Buildicy Delhi NCR",
    intro:
      "Serving founders, enterprises, and high-growth brands across New Delhi, Noida, and Gurugram, Buildicy combines AI enquiry automation with custom software engineering and extended development teams.",
    industries: [
      "E-Commerce & Marketplaces",
      "Real Estate & PropTech",
      "EdTech & Test Prep",
      "Fintech & Consulting",
      "Hospitality & Travel",
      "Enterprise Operations",
    ],
    services: [
      {
        title: "ENTRO — AI Growth Systems",
        description:
          "Capture, qualify, and follow up on high-volume Delhi NCR enquiries automatically.",
        href: "/verticals/ai-growth-systems",
      },
      {
        title: "Custom Software & Apps",
        description:
          "Custom ERP, CRM, SaaS platforms, and mobile apps engineered for scale and security.",
        href: "/verticals/custom-software",
      },
      {
        title: "Dedicated Development Teams",
        description:
          "Cost-effective, senior-minded engineering capacity supporting your North India team.",
        href: "/verticals/dedicated-teams",
      },
      {
        title: "EduTech Initiatives",
        description:
          "Online Grades 8–12 coding classes and institutional AI workshops across NCR.",
        href: "/verticals/edutech",
      },
    ],
    highlights: [
      "Pan-India remote delivery in IST across Delhi, Noida & Gurugram",
      "SEO-first, high-speed web engineering",
      "Scalable AI lead pipelines and custom CRMs",
    ],
    faqs: [
      {
        question: "Does Buildicy serve clients in Noida and Gurugram?",
        answer:
          "Yes. Buildicy partners with startups, agencies, and enterprises across New Delhi, Noida, Gurugram, and all of India.",
      },
    ],
  },
  {
    slug: "kochi",
    city: "Kochi",
    state: "Kerala",
    regionLabel: "KERALA HUB",
    title: "AI Automation & Digital Products for Kochi",
    headline: "Neighboring Kerala businesses & colleges, powered by AI.",
    metaTitle: "AI & Custom Software Company Serving Kochi, Kerala | Buildicy",
    metaDescription:
      "Located just across the border in Coimbatore, Buildicy serves Kochi and Kerala businesses with ENTRO AI Growth Systems, custom software, dedicated engineering teams, and EduTech programs.",
    keywords:
      "AI company Kochi, software development company Kochi, custom software Kerala, ENTRO AI Growth Systems Kerala, coding workshops Kochi, Buildicy Kochi",
    intro:
      "Located right next door in Coimbatore, Buildicy collaborates effortlessly with Kochi startups, tourism/hospitality brands, healthcare clinics, and Kerala colleges on AI automation, custom software, and tech education.",
    industries: [
      "Hospitality & Travel",
      "Healthcare & Wellness",
      "IT & Product Startups",
      "Higher Education & Schools",
      "Retail & D2C",
      "Marine & Logistics",
    ],
    services: [
      {
        title: "AI Growth Systems (ENTRO)",
        description:
          "Automated enquiry capture, qualification, and follow-ups ideal for travel, healthcare, and D2C teams.",
        href: "/verticals/ai-growth-systems",
      },
      {
        title: "Custom Software (BuildTech)",
        description:
          "Tailored ERP, booking/CRM platforms, web apps, and mobile apps designed for reliability.",
        href: "/verticals/custom-software",
      },
      {
        title: "Dedicated Development Teams",
        description:
          "Extended full-stack and mobile engineering capacity right next door in Coimbatore.",
        href: "/verticals/dedicated-teams",
      },
      {
        title: "EduTech Programs",
        description:
          "Practical AI workshops for Kerala colleges and online coding tracks for Grades 8–12.",
        href: "/verticals/edutech",
      },
    ],
    highlights: [
      "Close proximity from Coimbatore HQ for on-site Kerala workshops",
      "Strong fit for hospitality, clinics, and product startups",
      "End-to-end delivery from AI strategy to launch",
    ],
    faqs: [
      {
        question: "How close is Buildicy to Kochi?",
        answer:
          "Buildicy is headquartered in Coimbatore — just a short trip from Kochi — enabling easy hybrid collaboration across Kerala and South India.",
      },
    ],
  },
];

export const LOCATION_BY_SLUG: Record<string, LocationHub> = Object.fromEntries(
  LOCATION_HUBS.map((hub) => [hub.slug, hub]),
);
