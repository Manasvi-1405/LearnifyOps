// App.jsx
import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Award,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  Clock3,
  ChevronDown,
  FileSearch,
  FileText,
  Globe2,
  GraduationCap,
  Lightbulb,
  Mail,
  MapPin,
  Menu,
  Network,
  Phone,
  Quote,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  Search,
  X
} from "lucide-react";
import Footer from "./components/Footer.jsx";
import FloatingContact from "./components/FloatingContact.jsx";
import "./styles.css";
import SearchPage from "./pages/SearchPage";
import { servicesData } from "./data/servicesData";
import ServiceDetail from "./pages/ServiceDetail";
import AccreditationPage from "./pages/AccreditationPage";

const logo = "/assets/learnifyops-logo.webp";
const siteUrl = "https://learnifyops.com";
const siteLogo = `${siteUrl}/assets/learnifyops-logo-transparent.webp`;
const britInstituteUrl = "https://britinstitute.uk/";
const dbaBrochureUrl = "/assets/learnifyops-dba-brochure.pdf";
const dbaCurriculumUrl = "/assets/learnifyops-dba-curriculum-overview.pdf";
const dbaProgramHeroTitles = [
  "Build doctoral authority for executive leadership.",
  "Turn executive experience into DBA-level research.",
  "Earn a DBA built around strategic business decisions.",
  "Advance with a research-driven DBA pathway."
];

const navItems = [
  ["Home", "/"],
  ["DBA Program", "/program"],
  ["Curriculum", "/curriculum"],
  ["Experience", "/experience"],
  ["Admissions", "/admissions"],
  ["Universities", "/partnership"],
  ["Contact", "/contact"],
  ["Search", "/search"],
];


const partnerUniversities = [
  {
    initials: "KU",
    name: "Kennedy University",
    slug: "kennedy-university",
    type: "Partner University",
    country: "USA",
    programTitle: "Kennedy University DBA",
    focus: "Executive strategy, governance and applied management research",
    menuText: "Strategy, governance and applied research.",
    overview: "Kennedy University's Doctor of Business Administration pathway combines rigorous academic scholarship with practical executive experience for working leaders.",
    duration: "24–48 months",
    delivery: "Online, part-time, hybrid",
    accreditation: "ASIC; AACSB/ACBSP recognition details reviewed during profile assessment",
    about: "A US-based institution positioned for online executive education, flexible doctoral research and applied business scholarship.",
    highlights: [
      "Minimum 8+ years of professional experience in business, management or a related field",
      "Bachelor's degree or equivalent professional accomplishment",
      "Demonstrated leadership experience and measurable professional impact",
      "English proficiency suitable for doctoral writing and research defense"
    ],
    curriculum: [
      "Executive Leadership & Governance",
      "Advanced Business Analytics",
      "Global Market Strategy",
      "Organizational Transformation",
      "Doctoral Research & Publication"
    ],
    certificate: "Indicative sample certificate information is shared during the Kennedy University pathway review."
  },
  {
    initials: "BU",
    name: "Birchwood University",
    slug: "birchwood-university",
    type: "Partner University",
    country: "USA / International",
    programTitle: "Birchwood University DBA",
    focus: "Innovation, entrepreneurship and organizational transformation",
    menuText: "Innovation and business transformation.",
    overview: "A DBA pathway positioned for professionals who want to study growth, transformation and practical business model development.",
    duration: "24–48 months",
    delivery: "Online, flexible executive format",
    accreditation: "Recognition and awarding route confirmed during profile review",
    about: "A partner university route for entrepreneurs, transformation leaders and senior managers seeking applied doctoral credibility.",
    highlights: [
      "Suitable for entrepreneurs, managers and transformation leaders",
      "Professional leadership background considered during entry review",
      "Research interest aligned with business model innovation or growth",
      "Admission and credit details confirmed during candidate review"
    ],
    curriculum: [
      "Innovation and Global Business Models",
      "Organizational Change and Transformation",
      "Strategic Management Research",
      "Research Proposal Development",
      "Applied Dissertation Project"
    ],
    certificate: "Sample award format and documentation route are reviewed before application."
  },
  {
    initials: "FCU",
    name: "Florida Coastal University",
    slug: "florida-coastal-university",
    type: "Partner University",
    country: "USA",
    programTitle: "Florida Coastal University DBA",
    focus: "Global business, operational excellence and leadership practice",
    menuText: "Global business and leadership practice.",
    overview: "A DBA pathway for professionals seeking stronger research-led decision-making, leadership credibility and business execution capability.",
    duration: "24–48 months",
    delivery: "Online and part-time study options",
    accreditation: "Institutional recognition details confirmed during admissions review",
    about: "A DBA route for professionals who want to connect leadership practice with global business research and operational excellence.",
    highlights: [
      "Business leadership pathway for experienced candidates",
      "Applied research connected to executive practice",
      "Suitable for senior professionals and consultants",
      "Curriculum and fee structure reviewed before application"
    ],
    curriculum: [
      "Global Management and Operational Strategy",
      "Quantitative and Qualitative Research Methods",
      "Leadership Practice and Governance",
      "Business Execution and Performance Research",
      "Doctoral Thesis or Applied Research Defense"
    ],
    certificate: "Certificate and transcript pathway information is explained during university comparison."
  },
  {
    initials: "LSBS",
    name: "London School of Business and Science",
    slug: "london-school-of-business-and-science",
    type: "Partner Institution",
    country: "United Kingdom",
    programTitle: "London School of Business and Science DBA Pathway",
    focus: "Applied leadership, business strategy and executive research practice",
    menuText: "Applied leadership and business strategy.",
    overview: "A UK-focused DBA pathway for working professionals who want structured doctoral study connected to leadership, consulting and organizational performance.",
    duration: "24–48 months",
    delivery: "Online, blended and executive-friendly",
    accreditation: "Institutional recognition and awarding route confirmed during admissions review",
    about: "A business and science focused institution pathway positioned for professionals comparing UK-oriented executive education options.",
    highlights: [
      "Suitable for managers, founders and business consultants",
      "Professional leadership experience considered during profile review",
      "Research interest aligned with strategic business improvement",
      "Documentation and entry route confirmed before application"
    ],
    curriculum: [
      "Executive Strategy and Leadership",
      "Applied Business Research Methods",
      "Organizational Performance and Change",
      "Global Business Decision-making",
      "Doctoral Research Project"
    ],
    certificate: "Indicative certificate information and pathway documentation are shared during the profile review."
  },
  {
    initials: "DBS",
    name: "Dunster Business School",
    slug: "dunster-business-school",
    type: "Partner Institution",
    country: "International",
    programTitle: "Dunster Business School DBA",
    focus: "International business, leadership practice and applied executive scholarship",
    menuText: "International business and executive leadership.",
    overview: "A DBA pathway for senior professionals seeking an internationally positioned business doctorate with practical research application.",
    duration: "24–48 months",
    delivery: "Online and part-time executive study",
    accreditation: "Recognition, awarding and documentation details reviewed during profile assessment",
    about: "A business-school pathway for executives who want to connect professional experience with structured doctoral research and leadership credibility.",
    highlights: [
      "Designed for experienced managers and senior professionals",
      "Suitable for international executive and consulting profiles",
      "Applied research topic reviewed before application",
      "Final admissions route confirmed during advisor consultation"
    ],
    curriculum: [
      "International Business Strategy",
      "Executive Leadership and Governance",
      "Advanced Management Research",
      "Organizational Transformation",
      "Doctoral Thesis Development"
    ],
    certificate: "Sample certificate and final award route are discussed with eligible candidates before application."
  },
  {
    initials: "EMIT",
    name: "EMIT",
    slug: "emit",
    type: "Partner Institution",
    country: "International",
    programTitle: "EMIT DBA Pathway",
    focus: "Technology management, AI automation and enterprise systems",
    menuText: "Technology, AI and enterprise systems.",
    overview: "A technology-oriented pathway for professionals who want to connect management research with digital transformation and enterprise systems.",
    duration: "24–48 months",
    delivery: "Online, modular, executive-friendly",
    accreditation: "Recognition and institutional pathway confirmed during review",
    about: "A technology-management focused route for founders, operators and consultants connecting business research with digital transformation.",
    highlights: [
      "Relevant for founders, consultants and tech-enabled managers",
      "Connects business research with digital transformation",
      "Suitable for AI automation and enterprise systems research",
      "Pathway details validated during candidate profile review"
    ],
    curriculum: [
      "Digital Transformation and AI-enabled Operations",
      "Enterprise Systems and Process Automation",
      "Technology Strategy and Change Management",
      "Applied Business Research Methods",
      "Doctoral Research Project"
    ],
    certificate: "Indicative certificate and institutional documentation are discussed with eligible candidates."
  }
];

const productTools = [
  ["AI-Powered Application Auto-Apply", "Automates tedious job application workflows, helping students target top-tier opportunities with precision and consistency."],
  ["Enterprise Learning Management System", "A sophisticated, centralized platform delivering academic resources, modular coursework, and transparent progress metrics."],
  ["Adaptive AI Learning Assistant", "Personalized study companions that generate tailored study plans, mock quizzes, and academic feedback."],
  ["Professional CV Optimizer & Review System", "Helps students refine their CVs using industry-benchmarked templates, automated scans, and mentor review workflows."],
  ["Student Milestone Progress Dashboard", "Provides real-time visibility into academic milestones, research stages, and readiness for graduation."],
  ["Executive Career Placement Support Portal", "Streamlines direct employer matchmaking, corporate touchpoints, and tailored recruitment support."],
  ["Strategic Career Tracking Analytics", "Enables students to monitor interviews, feedback loops, and long-term career progression."],
  ["Enterprise CRM & Admissions Console", "Empowers administrative teams with workflow automation to handle enquiries, applications, and enrollments smoothly."]
];

const technologyServices = [
  "Custom Enterprise SaaS Products",
  "Tailored AI & Agentic Workflows",
  "Automated Business Process Engines",
  "Advanced Custom Software Development",
  "CRM Systems & Admissions Pipelines",
  "Corporate Workflow Optimization",
  "AI Integration & LLM Fine-Tuning",
  "Strategic Technology Consulting",
  "Digital Transformation Blueprints"
];

// --- STEP 4: Menu columns dynamically mapped to dedicated routes ---
const certificationMenuColumns = [
  {
    title: "Certification Programs",
    items: servicesData
      .filter((item) => item.category === "CERTIFICATION PROGRAMS")
      .map((item) => ({
        title: item.title,
        text: item.shortDesc,
        to: `/certification/${item.slug}`
      }))
  },
  {
    title: "Career Architecture",
    items: servicesData
      .filter((item) => item.category === "CAREER ARCHITECTURE")
      .map((item) => ({
        title: item.title,
        text: item.shortDesc,
        to: `/certification/${item.slug}`
      }))
  }
];

const dbaMenuColumns = [
  {
    title: "DBA Pathway",
    items: [
      { title: "Program Overview", text: "Executive DBA study for experienced professionals.", to: "/program" },
      { title: "Curriculum Framework", text: "Research-led learning for business practice.", to: "/curriculum" },
      { title: "Executive Experience", text: "Flexible study with global executive peers.", to: "/experience" }
    ]
  },
  {
    title: "Admissions Process",
    items: [
      { title: "Profile Review", text: "Academic fit, experience and next steps.", to: "/admissions" },
      { title: "Partner Universities", text: "Compare partner university DBA pathways.", to: "/partnership" },
      { title: "Request Prospectus", text: "Start a confidential conversation with our team.", to: "/contact" }
    ]
  }
];

const navToolItems = [
  {
    title: "Career Automation",
    text: "Auto-apply, matching and career workflows."
  },
  {
    title: "Enterprise LMS",
    text: "Learning, assessments and progress tracking."
  },
  {
    title: "Student Success",
    text: "CV tools, milestones and placement support."
  },
  {
    title: "Operations Systems",
    text: "Admissions, CRM and performance analytics."
  }
];

const toolsServicesMenuColumns = [
  {
    title: "Tools",
    intro: "In-house platforms supporting learning, placement and admissions.",
    items: navToolItems
  },
  {
    title: "Services",
    intro: "Technology services for automation, CRM and scalable software.",
    items: [
      { title: "SaaS Products", text: "Strategy, build and launch support." },
      { title: "AI Automation", text: "Automate repetitive work with AI." },
      { title: "Custom Software", text: "Web, mobile and enterprise applications." },
      { title: "Marketing Technology", text: "Funnels, campaigns and analytics." },
      { title: "CRM & Lead Management", text: "Lead pipelines, follow-ups and visibility." },
      { title: "Technology Consulting", text: "AI adoption and digital growth strategy." }
    ]
  }
];

const doctoralMenuTabs = [
  {
    label: "DBA",
    items: partnerUniversities.map((university) => ({
      title: university.programTitle,
      text: university.menuText,
      to: `/universities/${university.slug}`,
      badge: university.country
    }))
  },
  {
    label: "PhD",
    items: [
      { title: "PhD Pathway Review", text: "Review doctorate options for your profile.", to: "/contact" },
      { title: "Supervisor Fit Discussion", text: "Discuss topic readiness and supervisor fit.", to: "/contact" }
    ]
  },
  {
    label: "Honorary Doctorate",
    items: [
      { title: "Professional Impact Review", text: "Review leadership impact and eligibility.", to: "/contact" },
      { title: "Institutional Eligibility Check", text: "Confirm requirements with the awarding institution.", to: "/contact" },
      { title: "Profile Documentation", text: "Prepare achievements, references and evidence.", to: "/contact" }
    ]
  },
  {
    label: "Overview",
    items: [
      { title: "DBA Program Overview", text: "Understand the executive DBA pathway.", to: "/program" },
      { title: "Profile-first Guidance", text: "Confirm fit, documents and university options.", to: "/admissions" },
      { title: "Partner Institution Comparison", text: "Compare institutions, formats and degree routes.", to: "/partnership" }
    ]
  }
];

const megaMenus = [
  {
    key: "dba",
    label: "DBA Program",
    columns: dbaMenuColumns,
    footer: "For executives, entrepreneurs and senior managers.",
    cta: { label: "Request Prospectus", to: "/contact" }
  },
  {
    key: "doctoral",
    label: "Doctoral",
    type: "doctoral",
    tabs: doctoralMenuTabs,
    footer: "DBA pages open directly; other routes begin with a profile discussion.",
    cta: { label: "Schedule Profile Discussion", to: "/contact" }
  },
  {
    key: "certification",
    label: "Certification Program",
    columns: certificationMenuColumns,
    footer: "Delivered by Brit Institute, part of LearnifyOps.",
    cta: { label: "Visit Brit Institute Website", href: britInstituteUrl, external: true }
  },
  {
    key: "tools-services",
    label: "Tools & Services",
    columns: toolsServicesMenuColumns,
    footer: "Tools for students. Services for businesses.",
    cta: { label: "Discuss with Team", to: "/contact" }
  }
];

const valuePillars = [
  {
    icon: BriefcaseBusiness,
    title: "Executive Foresight",
    text: "Develop the leadership acumen, strategic agility, and research-backed perspective needed to steer complex organizations."
  },
  {
    icon: FileSearch,
    title: "Applied Scientific Research",
    text: "Address genuine corporate bottlenecks by converting rigorous research methodologies into immediately actionable business value."
  },
  {
    icon: Clock3,
    title: "Designed for Active Executives",
    text: "A flexible, high-caliber doctoral curriculum structure allowing seasoned professionals to continue their leadership careers."
  },
  {
    icon: Network,
    title: "Global Executive Network",
    text: "Collaborate alongside an international network of senior managers, founders, and industry champions representing global markets."
  }
];

const audience = [
  ["Senior Executive Leaders", "Scale your strategic influence from operational head to board-level visionary decision-maker."],
  ["Entrepreneurs & Founders", "Validate market innovations, scale business models, and create original IP through research."],
  ["Strategy Consultants", "Build authoritative, research-backed credentials that drive corporate advisory value at the highest levels."],
  ["Public Sector Administrators", "Apply scientific research paradigms to public policy, institutional modernization, and systemic reforms."],
  ["Corporate Directors", "Deepen quantitative and qualitative analytical capabilities to steer board-level strategy."],
  ["Academic Practitioners", "Bridge the gap between theoretical business models and actual market execution with doctoral distinction."]
];

const curriculum = [
  {
    number: "01",
    title: "Strategic Foresight & Change Orchestration",
    text: "Analyze advanced governance paradigms, system changes, and high-impact decision-making frameworks in global business environments."
  },
  {
    number: "02",
    title: "Doctoral Research Design & Methods",
    text: "Establish rigorous research foundations. Formulate query frameworks using qualitative and quantitative scholarly methodologies."
  },
  {
    number: "03",
    title: "Global Disruption & Growth Strategies",
    text: "Investigate market shifts, technological disruptions, and systemic operations that enable sustainable international scaling."
  },
  {
    number: "04",
    title: "Applied Doctoral Thesis & Research Project",
    text: "Synthesize executive insights into a peer-reviewed, defense-ready dissertation solving a critical business challenge."
  }
];

const journey = [
  ["Contextualize", "Define your academic vision, target research domains, and readiness for rigorous executive study."],
  ["Formulate", "Build analytical frameworks, master research methodologies, and outline your literature review."],
  ["Investigate", "Execute field studies and empirical data collection under direct academic mentorship and supervisor reviews."],
  ["Synthesize", "Defend your thesis, publish findings, and implement structural transformation inside your organization."]
];

const outcomes = [
  "Spearhead large-scale corporate transformations with deep research-backed authority",
  "Design innovative solutions to complex organizational challenges using scholarly methods",
  "Enhance professional credibility for board positions, consulting, and advisory appointments",
  "Tap into a prestigious global network of research scholars and corporate leaders",
  "Publish peer-reviewed contributions that advance modern management paradigms",
  "Elevate your career trajectory into C-suite leadership, specialized consulting, or academia"
];

const admissionsSteps = [
  ["Initial Profile Assessment", "Submit your executive resume and academic history for a comprehensive fit analysis."],
  ["Admissions Counsel Consultation", "Clarify program delivery models, align research goals, and select the target university pathway."],
  ["Document Drafting Guidance", "Receive detailed support in drafting your research statement and gathering academic references."],
  ["Formal Academic Presentation", "Submit your finalized dossier directly to the partner institution for formal board evaluation."]
];

const admissionsStats = [
  ["5K+", "Admissions Guided"],
  ["1:1", "Profile Review"],
  ["DBA", "Doctoral Pathway"],
  ["100%", "Transparent Guidance"]
];

const eligibility = [
  "Experienced professionals, management consultants, entrepreneurs, and senior directors",
  "A verified Master's degree, MBA, or equivalent senior-level professional qualification",
  "A well-defined interest in solving a strategic business, policy, or management challenge",
  "Commitment to independent, rigorous research alongside professional obligations",
  "Fluent English proficiency suitable for academic writing and doctoral defense"
];

const faq = [
  ["How is the program structured for active professionals?", "The DBA is built from the ground up for working leaders. Modular coursework and digital delivery allow you to study seamlessly alongside your corporate career."],
  ["What starting support do I receive for my research topic?", "You don't need a polished proposal. Our team helps you refine your area of interest into a viable doctoral research question during the onboarding phase."],
  ["Which partner universities award the final degree?", "We collaborate with partner institutions including Kennedy University, Birchwood University, Florida Coastal University, London School of Business and Science, Dunster Business School, and EMIT. Pathways are selected to fit your background and career goals."],
  ["What is the main difference between an MBA and a DBA?", "An MBA covers broad operational and management principles. A DBA focuses on generating new, original business knowledge through scientific research and applied methodologies."]
];

const trustMetrics = [
  ["5K+", "Admissions Guided"],
  ["1:1", "Admission Review"],
  ["DBA", "Doctoral Pathway"],
  ["100%", "Transparent Guidance"],
  ["Global", "Executive Network"],
  ["Flexible", "Learning Format"]
];

const academicNetworkSignals = [
  ["University Partnerships", "Partner institutions guide the academic pathway, admissions review and final degree process."],
  ["Geographic Presence", "A DBA pathway positioned for professionals comparing options across Europe, the United States, Australia and global markets."],
  ["Executive Program Design", "Doctoral study structured around working professionals, senior managers, founders and corporate advisors."],
  ["Recognition Pathways", "Institutional, admission and recognition details are discussed clearly before enrollment."]
];

const dbaTransformationPaths = [
  {
    start: "Corporate Leader",
    path: "Doctor of Business Administration",
    outcome: "Board-Level Authority",
    detail: "Convert leadership experience into applied management research and strategic credibility."
  },
  {
    start: "Founder",
    path: "DBA Research Pathway",
    outcome: "Industry Thought Leadership",
    detail: "Use doctoral research to validate business models, market innovation and organizational growth."
  },
  {
    start: "Senior Professional",
    path: "Executive Doctorate",
    outcome: "Academic Standing",
    detail: "Formalize professional expertise through a recognized doctoral pathway built around practical business application."
  },
  {
    start: "Consultant",
    path: "Applied Business Research",
    outcome: "Global Credibility",
    detail: "Strengthen advisory positioning with a research-driven qualification and international academic context."
  }
];

function universityPath(university) {
  return `/universities/${university.slug}`;
}

function getUniversityByPath(pathname) {
  const clean = pathname.replace(/\/$/, "");
  const slug = clean.split("/universities/")[1];
  return partnerUniversities.find((university) => university.slug === slug);
}
function getCertificationByPath(pathname) {
  const clean = (pathname || "").replace(/\/$/, "");
  if (!clean.startsWith("/certification/")) return null;
  const slug = clean.replace("/certification/", "");
  return servicesData.find((item) => item.slug === slug);
}

// --- STEP A: Path se certification item dhoondhne ke liye helper ---
// 1. Path normalization logic - certification ko kisi bhi halat me home('/') mat hone do
function normalisePath(pathname) {
  const clean = pathname.replace(/\/$/, "") || "/";
  if (clean.startsWith("/certification/")) return clean; // Guaranteed match
  if (clean.startsWith("/universities/")) return clean;
  if (clean.startsWith("/accreditation/")) return clean;
  return navItems.some(([, path]) => path === clean) ? clean : "/";
}



const defaultSeo = {
  title: "International DBA Program Pathways | LearnifyOps",
  description: "LearnifyOps helps experienced professionals, executives and entrepreneurs explore international Doctor of Business Administration pathways, partner universities, admissions guidance and flexible doctoral study options for India, Europe, the USA, the UK and Australia.",
  keywords: "Doctor of Business Administration, DBA program, DBA for Indian executives, online DBA India, international DBA, executive DBA, global DBA, DBA partner universities, DBA admissions guidance"
};

const seoByPath = {
  "/": defaultSeo,
  "/program": {
    title: "Doctor of Business Administration Program | LearnifyOps",
    description: "Explore a flexible Doctor of Business Administration pathway for experienced professionals seeking executive growth, research-led business expertise and international academic positioning.",
    keywords: "DBA program, Doctor of Business Administration program, executive DBA, DBA for working professionals, international business doctorate"
  },
  "/curriculum": {
    title: "DBA Curriculum and Research Framework | LearnifyOps",
    description: "Review DBA curriculum themes including executive leadership, business research, governance, strategy, organizational transformation and applied doctoral research.",
    keywords: "DBA curriculum, Doctor of Business Administration subjects, DBA research, executive leadership curriculum, business doctorate modules"
  },
  "/experience": {
    title: "Global DBA Experience for Executives | LearnifyOps",
    description: "Learn how global peer exchange, critique sessions, flexible milestones and advisor-led research support help experienced professionals complete doctoral study.",
    keywords: "global DBA network, executive doctoral experience, flexible DBA, DBA for senior managers, DBA Europe USA Australia India"
  },
  "/admissions": {
    title: "DBA Admissions and Profile Review | LearnifyOps",
    description: "Start a confidential DBA profile review to assess eligibility, professional experience, admissions fit, partner university options and next steps.",
    keywords: "DBA admissions, DBA eligibility, DBA profile review, Doctor of Business Administration admission India, DBA application support"
  },
  "/partnership": {
    title: "DBA Partner Universities | LearnifyOps",
    description: "Compare LearnifyOps partner university pathways for DBA, PhD and honorary doctorate routes, including curriculum focus, delivery model and admissions guidance.",
    keywords: "DBA partner universities, international DBA universities, Kennedy University DBA, Birchwood University DBA, Florida Coastal University DBA, EMIT DBA"
  },
  "/contact": {
    title: "Request DBA Prospectus and Consultation | LearnifyOps",
    description: "Request a DBA prospectus, curriculum overview or confidential advisor consultation for international doctoral pathway guidance.",
    keywords: "request DBA prospectus, DBA brochure, DBA consultation, DBA advisor, doctoral admissions guidance"
  }
};

function setHeadTag(selector, attribute, value) {
  if (!value) return;
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement(selector.startsWith("meta") ? "meta" : "link");
    const match = selector.match(/\[(name|property|rel)="([^"]+)"\]/);
    if (match) element.setAttribute(match[1], match[2]);
    document.head.appendChild(element);
  }
  element.setAttribute(attribute, value);
}

function buildSeo(path) {
  const university = getUniversityByPath(path);
  if (university) {
    return {
      title: `${university.programTitle} | LearnifyOps Partner University`,
      description: `${university.programTitle}: ${university.overview}`,
      keywords: `${university.name}, ${university.programTitle}, DBA university, Doctor of Business Administration, ${university.focus}, international DBA`,
      url: `${siteUrl}${universityPath(university)}`,
      type: "article",
      university
    };
  }

  const cert = getCertificationByPath(path);
  if (cert) {
    return {
      title: `${cert.title} | Brit Institute & LearnifyOps`,
      description: cert.overview,
      keywords: `${cert.title}, ${cert.category}, certification, placement`,
      url: `${siteUrl}/certification/${cert.slug}`,
      type: "article"
    };
  }

  return {
    ...(seoByPath[path] || defaultSeo),
    url: `${siteUrl}${path === "/" ? "/" : path}`,
    type: "website"
  };
}

function applySeo(path) {
  const seo = buildSeo(path);
  document.title = seo.title;
  setHeadTag('meta[name="description"]', "content", seo.description);
  setHeadTag('meta[name="keywords"]', "content", seo.keywords);
  setHeadTag('link[rel="canonical"]', "href", seo.url);
  setHeadTag('meta[property="og:title"]', "content", seo.title);
  setHeadTag('meta[property="og:description"]', "content", seo.description);
  setHeadTag('meta[property="og:url"]', "content", seo.url);
  setHeadTag('meta[property="og:type"]', "content", seo.type);
  setHeadTag('meta[property="og:image"]', "content", siteLogo);
  setHeadTag('meta[property="og:image:alt"]', "content", "LearnifyOps logo");
  setHeadTag('meta[name="twitter:title"]', "content", seo.title);
  setHeadTag('meta[name="twitter:description"]', "content", seo.description);
  setHeadTag('meta[name="twitter:image"]', "content", siteLogo);
}

function useRoute() {
  const normalisePath = (pathname) => {
    const clean = pathname.replace(/\/$/, "") || "/";
    if (getUniversityByPath(clean)) return clean;
    if (getCertificationByPath(clean)) return clean; // <--- YEH LINE CERTIFICATION KO "/" PAR RESET HONE SE ROKEGI
    return navItems.some(([, path]) => path === clean) ? clean : "/";
  };

  const [path, setPath] = useState(() => normalisePath(window.location.pathname));

  useEffect(() => {
    const syncRoute = () => setPath(normalisePath(window.location.pathname));
    window.addEventListener("popstate", syncRoute);
    return () => window.removeEventListener("popstate", syncRoute);
  }, []);

  const navigate = (to) => {
    const next = normalisePath(to);
    if (next !== path) {
      window.history.pushState({}, "", next);
      setPath(next);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return { path, navigate };
}

function Link({ to, navigate, children, className, onNavigate, ...props }) {
  return (
    <a
      href={to}
      className={className}
      onClick={(event) => {
        event.preventDefault();
        navigate(to);
        onNavigate?.();
      }}
      {...props}
    >
      {children}
    </a>
  );
}

function BrandLogo() {
  return <img className="brand-logo" src={logo} alt="LearnifyOps" />;
}

function Header({ path, navigate }) {
  const [open, setOpen] = useState(false);
  const [openMega, setOpenMega] = useState(null);
  const headerRef = useRef(null);

  useEffect(() => {
    setOpen(false);
    setOpenMega(null);
  }, [path]);

  useEffect(() => {
    const closeOnScroll = () => {
      setOpen(false);
      setOpenMega(null);
    };

    const closeOnOutsidePointer = (event) => {
      if (!headerRef.current?.contains(event.target)) {
        closeOnScroll();
      }
    };

    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        closeOnScroll();
      }
    };

    window.addEventListener("scroll", closeOnScroll, { passive: true, capture: true });
    document.addEventListener("pointerdown", closeOnOutsidePointer);
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      window.removeEventListener("scroll", closeOnScroll, { capture: true });
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  const closeMenus = () => {
    setOpen(false);
    setOpenMega(null);
  };

  return (
    <header className="site-header" ref={headerRef} onMouseLeave={() => setOpenMega(null)}>
      <div className="global-bar">
        <div className="container global-bar-inner">
          <span className="global-brandline"><Globe2 size={14} aria-hidden="true" /> LearnifyOps DBA Advisory</span>
          <span className="global-menu-line">DBA admissions <i /> university comparison <i /> curriculum guidance</span>
          <Link className="global-link" to="/contact" navigate={navigate}>Book Profile Review <ArrowRight size={13} aria-hidden="true" /></Link>
        </div>
      </div>
      <nav className="nav container" aria-label="Primary navigation">
        <Link className="brand" to="/" navigate={navigate} aria-label="LearnifyOps DBA home">
          <BrandLogo />
        </Link>
        <div className={open ? "nav-links open" : "nav-links"} id="primary-navigation">
          <Link to="/" navigate={navigate} className={path === "/" ? "active" : undefined} onMouseEnter={() => setOpenMega(null)} onNavigate={closeMenus}>
            Home
          </Link>
          {megaMenus.map((menu) => (
            <React.Fragment key={menu.key}>
              <div
                className="mega-nav-item"
                onMouseEnter={() => setOpenMega(menu.key)}
                onFocus={() => setOpenMega(menu.key)}
              >
                <button
                  className={openMega === menu.key ? "mega-trigger active" : "mega-trigger"}
                  type="button"
                  aria-expanded={openMega === menu.key}
                  aria-controls={`mega-${menu.key}`}
                  onClick={() => setOpenMega(openMega === menu.key ? null : menu.key)}
                >
                  {menu.label}<ChevronDown size={15} aria-hidden="true" />
                </button>
                <MegaMenu id={`mega-${menu.key}`} menu={menu} navigate={navigate} open={openMega === menu.key} onNavigate={closeMenus} />
              </div>
              {menu.key === "doctoral" && (
                <Link to="/partnership" navigate={navigate} className={path === "/partnership" ? "active" : undefined} onMouseEnter={() => setOpenMega(null)} onNavigate={closeMenus}>
                  Universities
                </Link>
              )}
            </React.Fragment>
          ))}
        </div>
        <Link
          className="header-cta"
          to="/contact"
          navigate={navigate}
          onMouseEnter={() => setOpenMega(null)}
        >
          Request Prospectus
          <ArrowRight size={16} aria-hidden="true" />
        </Link>

        <button
          className="header-search"
          type="button"
          onClick={() => navigate("/search")}
          onMouseEnter={() => setOpenMega(null)}
          aria-label="Search LearnifyOps"
        >
          <Search size={24} aria-hidden="true" />
        </button>

        <button
          className="nav-toggle"
          type="button"
          aria-label="Toggle navigation"
          aria-controls="primary-navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </nav>
    </header>
  );
}

function MegaMenu({ id, menu, navigate, open, onNavigate }) {
  const [activeTab, setActiveTab] = useState(menu.tabs?.[0]?.label || "");
  const activeDoctoralTab = menu.tabs?.find((tab) => tab.label === activeTab) || menu.tabs?.[0];
  const menuClassName = [
    "mega-menu",
    `mega-menu-${menu.key}`,
    menu.type === "doctoral" ? "mega-menu-doctoral" : "",
    open ? "open" : ""
  ].filter(Boolean).join(" ");

  return (
    <div className={menuClassName} id={id} role="region" aria-label={`${menu.label} menu`}>
      {menu.type === "doctoral" ? (
        <div className="doctoral-mega-layout">
          <div className="doctoral-mega-tabs" role="tablist" aria-label="Doctoral route categories">
            {menu.tabs.map((tab) => (
              <button
                key={tab.label}
                type="button"
                className={activeDoctoralTab?.label === tab.label ? "doctoral-mega-tab active" : "doctoral-mega-tab"}
                onMouseEnter={() => setActiveTab(tab.label)}
                onFocus={() => setActiveTab(tab.label)}
                onClick={() => setActiveTab(tab.label)}
                role="tab"
                aria-selected={activeDoctoralTab?.label === tab.label}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="doctoral-mega-panel" role="tabpanel">
            {activeDoctoralTab?.items.map((item) => (
              item.to ? (
                <Link
                  key={item.title}
                  to={item.to}
                  navigate={navigate}
                  className="doctoral-mega-item doctoral-mega-link"
                  onNavigate={onNavigate}
                >
                  <strong>{item.title}</strong>
                  <p>{item.text}</p>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              ) : (
                <article className="doctoral-mega-item" key={item.title}>
                  <strong>{item.title}</strong>
                  <p>{item.text}</p>
                </article>
              )
            ))}
          </div>
        </div>
      ) : (
        <div className={menu.key === "tools-services" ? "mega-menu-grid mega-menu-grid-tools-services" : "mega-menu-grid"}>
          {menu.columns.map((column) => (
            <div className="mega-menu-column" key={column.title}>
              <strong>{column.title}</strong>
              {column.intro && <p className="mega-menu-column-intro">{column.intro}</p>}
              {column.items.map((item) => (
                item.to ? (
                  <Link key={item.title} to={item.to} navigate={navigate} className="mega-menu-card" onNavigate={onNavigate}>
                    <span>{item.title}</span>
                    <p>{item.text}</p>
                  </Link>
                ) : (
                  <article className="mega-menu-card" key={item.title}>
                    <span>{item.title}</span>
                    <p>{item.text}</p>
                  </article>
                )
              ))}
            </div>
          ))}
        </div>
      )}
      <div className="mega-menu-footer">
        <p>{menu.footer}</p>
        {menu.cta.external ? (
          <a className="mega-menu-cta" href={menu.cta.href} target="_blank" rel="noreferrer">{menu.cta.label}<ArrowRight size={15} aria-hidden="true" /></a>
        ) : (
          <Link className="mega-menu-cta" to={menu.cta.to} navigate={navigate} onNavigate={onNavigate}>{menu.cta.label}<ArrowRight size={15} aria-hidden="true" /></Link>
        )}
      </div>
    </div>
  );
}

function Eyebrow({ icon: Icon = Sparkles, children }) {
  return <span className="eyebrow"><Icon size={15} aria-hidden="true" />{children}</span>;
}

function PrimaryButton({ to, navigate, children }) {
  return <Link className="btn btn-primary" to={to} navigate={navigate}>{children}<ArrowRight size={18} aria-hidden="true" /></Link>;
}

function SecondaryButton({ to, navigate, children }) {
  return <Link className="btn btn-secondary" to={to} navigate={navigate}>{children}</Link>;
}

function DownloadButton({ file, label, className = "", children }) {
  const openGate = () => {
    window.dispatchEvent(new CustomEvent("learnifyops:download-gate", {
      detail: { file, label }
    }));
  };

  return (
    <button className={`download-gate-trigger ${className}`.trim()} type="button" onClick={openGate}>
      {children || label}
    </button>
  );
}

function SectionIntro({ eyebrow, icon, title, text, align = "center" }) {
  return (
    <div className={`section-intro ${align === "left" ? "left" : ""} reveal`}>
      <Eyebrow icon={icon}>{eyebrow}</Eyebrow>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function HomeHero({ navigate }) {
  return (
    <section className="home-hero">
      <div className="container home-hero-grid">
        <div className="hero-copy reveal visible">
          <Eyebrow icon={GraduationCap}>Doctor of Business Administration</Eyebrow>
          <h1>Earn a DBA pathway built for <span>global executive authority.</span></h1>
          <p className="hero-lead">LearnifyOps helps experienced managers, founders, consultants and senior professionals compare international DBA pathways, review admissions fit and prepare for research-led business credibility.</p>
          <div className="partnership-note"><Building2 size={18} aria-hidden="true" /><span>Partner-university DBA admissions guidance with transparent pathway, curriculum and recognition discussions before enrollment.</span></div>
          <div className="hero-actions">
            <PrimaryButton to="/contact" navigate={navigate}>Book DBA Consultation</PrimaryButton>
            <DownloadButton className="btn btn-secondary" file={dbaBrochureUrl} label="DBA Brochure">Download Brochure</DownloadButton>
          </div>
        </div>
        <div className="hero-visual reveal visible">
          <img src="/assets/dba-home-hero-v2.webp" alt="International executives participating in a strategic DBA roundtable" />
          <div className="hero-visual-card">
            <span>Prestigious Executive Pathway</span>
            <strong>Doctoral thesis targeting actual market disruption.</strong>
            <small>London · New York · Sydney · Worldwide</small>
          </div>
        </div>
      </div>
    </section>
  );
}

function GlobalAcademicNetworkSection({ navigate }) {
  return (
    <section className="section academic-network-section">
      <div className="container academic-network-layout">
        <div className="academic-network-copy reveal">
          <Eyebrow icon={Globe2}>Global Academic Network</Eyebrow>
          <h2>Academic partnerships and institutional signals should be visible before enrollment.</h2>
          <p>University partnerships, geographic relevance, candidate community and recognition pathways are presented clearly from the first DBA consultation.</p>
          <PrimaryButton to="/partnership" navigate={navigate}>Explore Partner Universities</PrimaryButton>
        </div>
        <div className="academic-network-panel reveal">
          {academicNetworkSignals.map(([title, text]) => (
            <article key={title}>
              <span><CheckCircle2 size={17} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
      <div className="container academic-logo-marquee reveal" aria-label="Partner institutions">
        {partnerUniversities.concat(partnerUniversities).map((university, index) => (
          <span key={`${university.name}-${index}`}>{university.name}</span>
        ))}
      </div>
    </section>
  );
}

function DbaTransformationSection({ navigate }) {
  return (
    <section className="section dba-transformation-section">
      <div className="container">
        <SectionIntro
          eyebrow="The Transformation Journey"
          icon={Target}
          title="From professional achievement to global academic credibility."
          text="Professionals do not invest in a DBA only for a title. They invest in credibility, authority, recognition and a more research-driven professional identity."
        />
        <div className="dba-path-grid">
          {dbaTransformationPaths.map((item) => (
            <article className="dba-path-card reveal" key={item.start}>
              <div className="path-step">
                <span>Starting Point</span>
                <h3>{item.start}</h3>
              </div>
              <div className="path-step">
                <span>Pathway</span>
                <h4>{item.path}</h4>
              </div>
              <div className="path-step">
                <span>Outcome</span>
                <strong>{item.outcome}</strong>
              </div>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
        <div className="center-action"><PrimaryButton to="/admissions" navigate={navigate}>Find Your DBA Path</PrimaryButton></div>
      </div>
    </section>
  );
}

function TrustIndicatorsSection() {
  return (
    <section className="trust-strip">
      <div className="container trust-grid">
        {trustMetrics.map(([value, label]) => (
          <article key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

function ProgramFacts() {
  const facts = [
    ["Qualification", "Doctor of Business Administration (DBA)"],
    ["Scholarly Approach", "Applied, research-driven business models"],
    ["Candidate Profile", "Directors, consultants, and active founders"],
    ["Admissions Pipeline", "Transparent university matchmaking"]
  ];

  return (
    <section className="fact-strip">
      <div className="container fact-grid">
        {facts.map(([label, value]) => <article key={label}><span>{label}</span><strong>{value}</strong></article>)}
      </div>
    </section>
  );
}

function ValueSection() {
  return (
    <section className="section section-white">
      <div className="container">
        <SectionIntro
          eyebrow="Academic Authority"
          icon={Award}
          title="Doctoral rigor engineered for immediate enterprise impact."
          text="A Doctor of Business Administration equips you to formulate original insights, defend management decisions, and author solutions to critical bottlenecks."
        />
        <div className="value-grid">
          {valuePillars.map(({ icon: Icon, title, text }) => (
            <article className="value-card reveal" key={title}>
              <span className="icon-box"><Icon size={23} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ResearchSection({ navigate, image = "/assets/dba-home-research-v2.webp", variant = "home" }) {
  return (
    <section className={`section research-section research-${variant}`}>
      <div className="container split-layout">
        <div className="split-image reveal">
          <img src={image} alt="Executive doctoral candidate reviewing applied research with an academic supervisor" />
          <div className="image-badge"><BookOpen size={18} aria-hidden="true" />Empirical Fieldwork</div>
        </div>
        <div className="split-copy reveal">
          <Eyebrow icon={Lightbulb}>Scientific Management Paradigm</Eyebrow>
          <h2>Transform live corporate challenges into your doctoral dissertation.</h2>
          <p>We believe doctoral research should yield immediate, observable market value. Your active corporate environment serves as the primary dataset, allowing you to solve organizational friction while earning your degree.</p>
          <ul className="check-list">
            <li><CheckCircle2 size={18} />Synthesize academic frameworks with corporate decisions</li>
            <li><CheckCircle2 size={18} />Enhance empirical, qualitative, and quantitative analysis</li>
            <li><CheckCircle2 size={18} />Author an original, publishable contribution to management literature</li>
          </ul>
          <PrimaryButton to="/program" navigate={navigate}>Explore DBA Pathway</PrimaryButton>
        </div>
      </div>
    </section>
  );
}

function JourneySection() {
  return (
    <section className="section section-white">
      <div className="container">
        <SectionIntro eyebrow="Doctoral Roadmap" icon={Target} title="A structured transition from executive leadership to management research." />
        <div className="journey-grid">
          {journey.map(([title, text], index) => (
            <article className="journey-card reveal" key={title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function UniversitiesSection({ navigate, compact = false }) {
  const universityRailRef = useRef(null);
  const [selectedUniversity, setSelectedUniversity] = useState(null);
  const slideUniversities = (direction) => {
    universityRailRef.current?.scrollBy({
      left: direction * 380,
      behavior: "smooth"
    });
  };

  return (
    <section className={compact ? "universities-section universities-compact" : "universities-section"}>
      <div className="container">
        <div className="universities-heading reveal">
          <div>
            <span className="universities-badge"><Building2 size={18} aria-hidden="true" /> Partner Universities</span>
            <h2>Compare DBA routes before choosing a partner institution.</h2>
          </div>
          <div className="universities-intro">
            <p>LearnifyOps helps you compare eligibility fit, duration, delivery mode, curriculum focus, fee notes, documents and recognition information before you apply.</p>
            <div className="universities-downloads">
              <DownloadButton file={dbaBrochureUrl} label="DBA Brochure"><FileText size={16} aria-hidden="true" /> Download Brochure</DownloadButton>
              <DownloadButton file={dbaCurriculumUrl} label="DBA Curriculum"><BookOpen size={16} aria-hidden="true" /> Download Curriculum</DownloadButton>
            </div>
            {compact && <Link className="text-link" to="/partnership" navigate={navigate}>View Partners <ArrowRight size={17} /></Link>}
          </div>
        </div>
        <div className="university-carousel-shell reveal">
          <div className="university-carousel-top">
            <span>{partnerUniversities.length} partner institutions</span>
            <div className="university-carousel-controls" aria-label="University carousel controls">
              <button type="button" onClick={() => slideUniversities(-1)} aria-label="Show previous universities">←</button>
              <button type="button" onClick={() => slideUniversities(1)} aria-label="Show next universities">→</button>
            </div>
          </div>
          <div className="university-card-rail" ref={universityRailRef}>
            {partnerUniversities.map((university, index) => (
              <button
                type="button"
                className={selectedUniversity?.name === university.name ? "university-card active" : "university-card"}
                key={university.name}
                onClick={() => setSelectedUniversity(university)}
                aria-expanded={selectedUniversity?.name === university.name}
              >
                <div className="university-card-top">
                  <span className="university-logo-plaque" aria-label={`${university.name} logo`}>
                    <Building2 size={20} aria-hidden="true" />
                    <strong>{university.name}</strong>
                  </span>
                  <span className="university-index">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className="university-card-meta">
                  <span className="university-type">{university.type}</span>
                  <span className="university-country-pill">{university.country}</span>
                </div>
                <h3>{university.name}</h3>
                <p>{university.overview}</p>
                <span className="university-detail">View university details <ArrowRight size={15} /></span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function UniversityDetailPage({ navigate, university }) {
  return (
    <>
      <PageHero
        eyebrow={`${university.country} · Doctoral Pathway`}
        icon={Building2}
        tone="executive"
        image="/assets/dba-universities-hero-v2.webp"
        caption={university.name}
        title={university.programTitle}
        text={university.overview}
      />
      <section className="section section-sky">
        <div className="container">
          <div className="university-detail-panel university-detail-page-panel reveal visible" role="region" aria-label={`${university.name} pathway details`}>
            <div className="university-detail-heading">
              <div>
                <span className="university-type">Partner institution · {university.country}</span>
                <h3>{university.name}</h3>
                <p>{university.focus}</p>
              </div>
              <Link className="text-link" to="/partnership" navigate={navigate}>View all universities <ArrowRight size={17} /></Link>
            </div>
            <div className="university-program-stats" aria-label={`${university.name} DBA facts`}>
              <article>
                <span>Duration</span>
                <strong>{university.duration}</strong>
              </article>
              <article>
                <span>Delivery</span>
                <strong>{university.delivery}</strong>
              </article>
              <article>
                <span>Recognition</span>
                <strong>{university.accreditation}</strong>
              </article>
            </div>
            <div className="university-detail-actions">
              <div className="university-detail-buttons">
                <DownloadButton file={dbaBrochureUrl} label={`${university.name} DBA Brochure`}><FileText size={16} aria-hidden="true" /> Brochure</DownloadButton>
                <DownloadButton file={dbaCurriculumUrl} label={`${university.name} DBA Curriculum`}><BookOpen size={16} aria-hidden="true" /> Curriculum</DownloadButton>
                <PrimaryButton to="/contact" navigate={navigate}>Request Profile Review</PrimaryButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function AudienceSection({ navigate }) {
  return (
    <section className="section section-sky">
      <div className="container">
        <SectionIntro eyebrow="Candidate Fit" icon={Users} title="Designed for ambitious managers ready to achieve board-level credibility." />
        <div className="audience-grid">
          {audience.map(([title, text]) => <article className="audience-card reveal" key={title}><h3>{title}</h3><p>{text}</p></article>)}
        </div>
        <div className="center-action"><PrimaryButton to="/admissions" navigate={navigate}>Review Entry Profile</PrimaryButton></div>
      </div>
    </section>
  );
}

function PageHero({ eyebrow, icon, title, text, image, tone = "midnight", caption = "Global DBA pathway" }) {
  return (
    <section className={`page-hero page-hero-${tone}`}>
      <div className="container page-hero-grid">
        <div className="page-hero-copy reveal visible">
          <Eyebrow icon={icon}>{eyebrow}</Eyebrow>
          <h1>{title}</h1>
          <p>{text}</p>
          <span className="page-caption">{caption}</span>
        </div>
        <div className="page-hero-image reveal visible">
          <img src={image} alt="" />
        </div>
      </div>
    </section>
  );
}

function OutcomesSection() {
  return (
    <section className="section section-sky">
      <div className="container outcome-layout">
        <div className="outcome-copy reveal">
          <Eyebrow icon={Award}>Executive Milestones</Eyebrow>
          <h2>Earn credentials backed by academic rigor.</h2>
          <p>Gain the research literacy, statistical insight, and public defense capability to advise board members, lead transitions, and author management frameworks.</p>
        </div>
        <div className="outcome-list reveal">
          {outcomes.map((item) => <div key={item}><CheckCircle2 size={19} aria-hidden="true" /><span>{item}</span></div>)}
        </div>
      </div>
    </section>
  );
}

function CurriculumSection() {
  return (
    <section className="section section-white">
      <div className="container">
        <SectionIntro
          eyebrow="Core Framework"
          icon={BookOpen}
          title="Modular, research-focused curriculum tailored for management professionals."
          text="While exact modules depend on your selected university, this framework communicates the vital knowledge domains necessary for a defense-ready doctoral thesis."
        />
        <div className="curriculum-grid ">
          {curriculum.map(({ number, title, text }) => (
            <article className="curriculum-card reveal" key={number}>
              <span>{number}</span><h3>{title}</h3><p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CohortSection() {
  return (
    <section className="section section-white">
      <div className="container split-layout reverse">
        <div className="split-copy reveal">
          <Eyebrow icon={Network}>Executive Experience</Eyebrow>
          <h2>Learn within a prestigious, globally connected peer ecosystem.</h2>
          <p>LearnifyOps connects you with executives, founders, and consultants across major trade zones. Collaborate on modules, critique research frameworks, and build lifelong professional relationships.</p>
        </div>
      </div>
    </section>
  );
}

function TestimonialSection() {
  return (
    <section className="quote-band">
      <div className="container quote-inner reveal">
        <Quote size={36} aria-hidden="true" />
        <blockquote>"A Doctor of Business Administration empowers seasoned executives to conceptualize complex corporate behavior and orchestrate systemic transformation."</blockquote>
        <p>Strategic Peer Positioning for Professional Scholars</p>
      </div>
    </section>
  );
}

function AdmissionsSection({ navigate }) {
  return (
    <section className="section admissions-section">
      <div className="container admissions-layout">
        <div className="admissions-copy reveal">
          <Eyebrow icon={ShieldCheck}>Entry Standards</Eyebrow>
          <h2>Your profile review should confirm fit before you apply.</h2>
          <p>Before selecting a partner-university DBA pathway, we review your academic background, leadership experience, research direction and documentation readiness.</p>
          <ul className="check-list">
            {eligibility.map((item) => <li key={item}><CheckCircle2 size={18} />{item}</li>)}
          </ul>
          <PrimaryButton to="/contact" navigate={navigate}>Submit Profile Review</PrimaryButton>
        </div>
        <div className="admissions-steps reveal">
          {admissionsSteps.map(([title, text], index) => (
            <article key={title}><span>{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div></article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section className="section! section-sky! relative! overflow-hidden!">
      <div className="container! relative! z-10!">
        <SectionIntro
          eyebrow="Support & Advice"
          icon={FileText}
          title="Clear guidance for your doctoral journey."
        />
        <div className="mt-12! grid! grid-cols-1! gap-6! md:grid-cols-2!">
          {faq.map(([question, answer]) => (
            <article key={question} className="rounded-2xl! border! border-slate-200! bg-white! p-6! shadow-sm!">
              <h3 className="text-lg! font-bold! text-slate-900! mb-2!">{question}</h3>
              <p className="text-sm! text-slate-600! leading-relaxed!">{answer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection({ handleSubmit, formState, formStatus }) {
  return (
    <section className="section contact-page-section">
      <div className="container contact-shell">
        <div className="contact-hero-card reveal">
          <div className="contact-hero-copy">
            <Eyebrow icon={Mail}>Advisor Onboarding</Eyebrow>
            <h1>Book a focused DBA profile review.</h1>
            <p>Share your background, leadership experience and research goals. We will help you understand pathway fit, university options, documents and next steps.</p>
          </div>
          <div className="contact-quick-grid" aria-label="Contact information">
            <a className="contact-icon-only" href="mailto:info@learnifyops.com" aria-label="Email info@learnifyops.com"><Mail size={18} /><strong>info@learnifyops.com</strong></a>
            <a className="contact-icon-only" href="tel:+447447177848" aria-label="Call +44 7447 177848"><Phone size={18} /><strong>+44 7447 177848</strong></a>
            <span><MapPin size={18} /><span>Support office</span><strong>UK & India</strong></span>
            <span><Globe2 size={18} /><span>Time zones</span><strong>UK · USA · Australia</strong></span>
          </div>
        </div>
        <form className="contact-form reveal" onSubmit={handleSubmit} aria-describedby="privacy-help form-status">
          <div className="contact-form-heading">
            <span>Profile review request</span>
            <p>Complete this short form and our team will contact you with the right next step.</p>
          </div>
          <div className="form-row">
            <label htmlFor="name">Full Name<input id="name" type="text" name="name" placeholder="Your full name" autoComplete="name" required /></label>
            <label htmlFor="email">Work Email<input id="email" type="email" name="email" placeholder="you@company.com" autoComplete="email" required /></label>
          </div>
          <div className="form-row">
            <label htmlFor="phone">Contact Number<input id="phone" type="tel" name="phone" placeholder="+44 / +1 / +61..." autoComplete="tel" /></label>
            <label htmlFor="type">Primary Interest<select id="type" name="type" required><option>Request the DBA prospectus</option><option>Arrange a profile review</option><option>Discuss certification support</option><option>Discuss placement support</option><option>Discuss technology services</option><option>Compare university pathways</option></select></label>
          </div>
          <label htmlFor="message">Research Area / Project Goals<textarea id="message" name="message" placeholder="Briefly describe your goals." required /></label>
          <button className="btn btn-primary submit-button" type="submit" disabled={formState === "saving"}>{formState === "saving" ? "Submitting..." : "Submit Inquiry"}<ArrowRight size={18} /></button>
          <p id="form-status" className={`form-status ${formState}`} role="status">{formStatus}</p>
        </form>
      </div>
    </section>
  );
}

function FinalCta({ navigate, tone = "doctoral", title = "Accelerate your leadership with a research-driven DBA pathway." }) {
  return (
    <section className={`final-cta final-cta-${tone}`}>
      <div className="container final-cta-inner reveal">
        <div><Eyebrow icon={GraduationCap}>Academic Onboarding</Eyebrow><h2>{title}</h2></div>
        <div className="final-actions">
          <PrimaryButton to="/contact" navigate={navigate}>Consult An Advisor</PrimaryButton>
          <SecondaryButton to="/program" navigate={navigate}>View Program Details</SecondaryButton>
        </div>
      </div>
    </section>
  );
}

function HomePage({ navigate }) {
  return (
    <>
      <HomeHero navigate={navigate} />
      <TrustIndicatorsSection />
      <GlobalAcademicNetworkSection navigate={navigate} />
      <ProgramFacts />
      <DbaTransformationSection navigate={navigate} />
      <ValueSection />
      <UniversitiesSection navigate={navigate} compact />
      <ResearchSection navigate={navigate} />
      <AudienceSection navigate={navigate} />
      <FinalCta navigate={navigate} />
    </>
  );
}

function ProgramPage({ navigate }) {
  const [heroTitle] = useState(() => dbaProgramHeroTitles[Math.floor(Math.random() * dbaProgramHeroTitles.length)]);
  return <><PageHero eyebrow="DBA Program" icon={GraduationCap} tone="midnight" image="/assets/dba-program-hero-v2.webp" caption="Research-led executive doctorate" title={heroTitle} text="Build doctoral-level business authority through structured research." /><ProgramFacts /><ValueSection /><OutcomesSection /><ResearchSection navigate={navigate} image="/assets/dba-program-research-v2.webp" variant="program" /><FinalCta navigate={navigate} tone="research" title="Turn executive experience into doctoral-level business research." /></>;
}

function CurriculumPage({ navigate }) {
  return <>
    <PageHero eyebrow="Curriculum Framework" icon={BookOpen} tone="editorial" image="/assets/dba-curriculum-hero-v2.webp" title="Modular coursework leading to a defense-ready dissertation." text="Review the DBA structure and research milestones." />
    <CurriculumSection />
    <JourneySection />
    <FinalCta navigate={navigate} tone="curriculum" title="Review the DBA curriculum before choosing your pathway." />
  </>;
}

function ExperiencePage({ navigate }) {
  return <><PageHero eyebrow="Executive Experience" icon={Network} tone="executive" image="/assets/dba-experience-hero-v2.webp" title="Learn within a globally connected executive network." text="The DBA experience is built for senior professionals." /><CohortSection /><TestimonialSection /><AudienceSection navigate={navigate} /><FinalCta navigate={navigate} tone="network" title="Join a DBA pathway designed for senior professional momentum." /></>;
}

function AdmissionsPage({ navigate }) {
  return <><PageHero eyebrow="Admissions Profile" icon={ShieldCheck} tone="warm" image="/assets/dba-admissions-hero-v2.webp" title="Start with a profile review before selecting your DBA pathway." text="Share your academic background and leadership experience." /><AdmissionsSection navigate={navigate} /><FaqSection /><FinalCta navigate={navigate} tone="admissions" title="Start with a profile review before selecting a DBA pathway." /></>;
}

function PartnershipPage({ navigate }) {
  return (
    <>
      <PageHero eyebrow="Partner Network" icon={Building2} tone="campus" image="/assets/dba-universities-hero-v2.webp" title="Compare partner institutions with clear DBA admissions guidance." text="Compare options before you apply." />
      <UniversitiesSection navigate={navigate} />
      <FinalCta navigate={navigate} tone="partner" title="Request a side-by-side DBA route comparison before you apply." />
    </>
  );
}

function ContactPage({ contactProps }) {
  return <><ContactSection {...contactProps} /></>;
}

function App() {
  const { path, navigate } = useRoute();
  const [formStatus, setFormStatus] = useState("");
  const [formState, setFormState] = useState("idle");
  const [cookieDismissed, setCookieDismissed] = useState(() => localStorage.getItem("learnifyops-cookie-note") === "dismissed");

  useEffect(() => {
    applySeo(path);
  }, [path]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormState("saving");
    setFormStatus("Submitting your profile inquiry...");
    setTimeout(() => {
      setFormState("success");
      setFormStatus("Thank you. Inquiry submitted.");
    }, 800);
  };

  const contactProps = { handleSubmit, formState, formStatus };

  // Route resolvers
  const universityPage = getUniversityByPath(path);
  
  // --- STEP C: Dynamic certification page matching ---
  const certificationPage = getCertificationByPath(path);

  const isAccreditation = path.startsWith("/accreditation/");
  const accSlug = isAccreditation ? path.split("/accreditation/")[1] : null;

  const pages = {
    "/": <HomePage navigate={navigate} />,
    "/program": <ProgramPage navigate={navigate} />,
    "/curriculum": <CurriculumPage navigate={navigate} />,
    "/experience": <ExperiencePage navigate={navigate} />,
    "/admissions": <AdmissionsPage navigate={navigate} />,
    "/partnership": <PartnershipPage navigate={navigate} />,
    "/contact": <ContactPage contactProps={contactProps} />,
    "/search": <SearchPage navigate={navigate} Link={Link} />
  };

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header path={path} navigate={navigate} />

      {/* Main rendering area */}
      <main id="main">
        {isAccreditation ? (
          <AccreditationPage universitySlug={accSlug} navigate={navigate} />
        ) : universityPage ? (
          <UniversityDetailPage navigate={navigate} university={universityPage} />
        ) : certificationPage ? (
          <ServiceDetail service={certificationPage} navigate={navigate} />
        ) : (
          pages[path] || pages["/"]
        )}
      </main>

      <Footer navigate={navigate} />
      <FloatingContact />
    </>
  );
}

export default App;