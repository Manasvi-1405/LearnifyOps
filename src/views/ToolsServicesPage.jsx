
import {
  ArrowRight,
  BrainCircuit,
  Code2,
  GraduationCap,
  Briefcase,
  Users,
  LayoutDashboard,
  Workflow,
  Database,
  TrendingUp,
  Globe,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Target,
  Layers,
  Rocket,
  Building2,
  Laptop
} from "lucide-react";

import "./ToolsServicesPage.css";

const tools = [
  {
    icon: Briefcase,
    title: "Career Automation",
    text: "Simplify career development with intelligent job matching, application workflows and career management tools.",
    features: [
      "Job matching",
      "Application workflows",
      "Career management"
    ]
  },
  {
    icon: GraduationCap,
    title: "Enterprise Learning Management System",
    text: "Manage digital learning, live sessions, assessments and learner progress through a structured learning ecosystem.",
    features: [
      "Student dashboards",
      "Attendance tracking",
      "Learning management"
    ]
  },
  {
    icon: Users,
    title: "Student Success",
    text: "Support learners throughout their academic and professional journey with structured career development tools.",
    features: [
      "CV development",
      "Learning milestones",
      "Placement support"
    ]
  },
  {
    icon: LayoutDashboard,
    title: "Operations Systems",
    text: "Streamline institutional operations with centralised admissions, CRM and performance management systems.",
    features: [
      "Admissions management",
      "Operational dashboards",
      "Performance analytics"
    ]
  }
];

const services = [
  {
    icon: Layers,
    title: "Build & Automate SaaS Products",
    text: "Turn your business idea into a scalable software product with structured development and automation.",
    features: [
      "Product strategy",
      "MVP development",
      "Subscription platforms",
      "API integrations"
    ]
  },
  {
    icon: BrainCircuit,
    title: "AI Automation Solutions",
    text: "Reduce repetitive manual work and improve operational efficiency through intelligent AI-powered workflows.",
    features: [
      "AI chatbots",
      "Workflow automation",
      "Generative AI integration",
      "Intelligent assistants"
    ]
  },
  {
    icon: Code2,
    title: "Custom Software Development",
    text: "Build software around your actual business requirements rather than adapting your business to existing software.",
    features: [
      "Web applications",
      "Business portals",
      "Enterprise applications",
      "Backend development"
    ]
  },
  {
    icon: TrendingUp,
    title: "Marketing Technology",
    text: "Connect marketing, customer journeys and business analytics through integrated technology solutions.",
    features: [
      "Marketing automation",
      "Conversion tracking",
      "Campaign dashboards",
      "Lead generation workflows"
    ]
  },
  {
    icon: Database,
    title: "CRM & Lead Management",
    text: "Centralise customer information, track opportunities and improve visibility across your sales operations.",
    features: [
      "Lead management",
      "Sales pipelines",
      "Automated follow-ups",
      "Reporting dashboards"
    ]
  },
  {
    icon: Target,
    title: "Technology Consulting",
    text: "Identify the right digital strategy, architecture and technology solutions for your business objectives.",
    features: [
      "AI adoption strategy",
      "Digital transformation",
      "Technology roadmaps",
      "System architecture"
    ]
  }
];

const industries = [
  {
    icon: GraduationCap,
    title: "Universities & Education",
    text: "Learning platforms, admissions systems and academic operations."
  },
  {
    icon: Building2,
    title: "Corporate Enterprises",
    text: "Business automation, CRM and operational intelligence."
  },
  {
    icon: Rocket,
    title: "Startups",
    text: "MVP development, SaaS products and scalable technology."
  },
  {
    icon: Globe,
    title: "Professional Services",
    text: "Digital workflows, customer platforms and reporting systems."
  }
];

const process = [
  {
    title: "Discovery",
    text: "Understand your business, challenges and technology requirements."
  },
  {
    title: "Strategy & Design",
    text: "Define the solution architecture, user experience and project roadmap."
  },
  {
    title: "Development",
    text: "Build the solution using appropriate technologies and structured development."
  },
  {
    title: "Testing & Launch",
    text: "Validate functionality, performance and security before deployment."
  },
  {
    title: "Continuous Improvement",
    text: "Discuss ongoing support, optimisation and future development requirements."
  }
];

const faqs = [
  [
    "Can LearnifyOps develop custom software for my business?",
    "We can discuss your business requirements and propose a suitable custom software development approach."
  ],
  [
    "Do you provide enterprise LMS solutions?",
    "We offer discussions around learning management platforms, student portals, academic workflows and institutional operations."
  ],
  [
    "Can AI be integrated into our existing software?",
    "AI integration depends on your existing architecture, available APIs, data requirements and business objectives."
  ],
  [
    "Do you work with universities and startups?",
    "Our technology solutions are designed to support educational institutions, startups and established businesses."
  ],
  [
    "How much does software development cost?",
    "Project costs depend on functionality, complexity, integrations, development requirements and delivery timelines."
  ],
  [
    "Do you provide support after deployment?",
    "Ongoing maintenance and support arrangements can be discussed as part of the project scope."
  ]
];

export default function ToolsServicesPage({ navigate }) {
  const scrollToServices = () => {
    document
      .getElementById("lts-services")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const contactTeam = () => navigate("/contact");

  return (
    <div className="lo-tech">

      {/* HERO */}

      <section className="lts-hero">
        <div className="lts-hero-content">
          <span className="lts-eyebrow">
            LEARNIFYOPS TECHNOLOGY SOLUTIONS
          </span>

          <h1>
            Build Smarter.
            <br />
            Automate Faster.
            <br />
            <span>Scale with Confidence.</span>
          </h1>

          <p>
            Transform your organisation with intelligent AI
            automation, custom software, enterprise learning
            platforms and scalable digital solutions.
          </p>

          <div className="lts-actions">
            <button
              className="lts-btn"
              onClick={contactTeam}
            >
              Discuss Your Project
              <ArrowRight size={19} />
            </button>

            <button
              className="lts-btn lts-outline"
              onClick={scrollToServices}
            >
              Explore Our Services
            </button>
          </div>

          <div className="lts-hero-features">
            <span><CheckCircle2 size={17} /> Business-focused</span>
            <span><CheckCircle2 size={17} /> Scalable Solutions</span>
            <span><CheckCircle2 size={17} /> AI-driven Innovation</span>
          </div>
        </div>

        <div className="lts-hero-visual">
          <div className="lts-visual-glow" />

          <div className="lts-dashboard">
            <div className="lts-dashboard-top">
              <div className="lts-dots">
                <i /><i /><i />
              </div>
              <span>LearnifyOps Technology</span>
            </div>

            <img
              src="/assets/learnifyops-ai-hero.png"
              alt="LearnifyOps artificial intelligence technology"
              decoding="async"
              fetchPriority="high"
            />

            <div className="lts-dashboard-bottom">
              <div>
                <BrainCircuit size={25} />
                <span>Artificial Intelligence</span>
              </div>
              <div>
                <Workflow size={25} />
                <span>Automation</span>
              </div>
              <div>
                <Code2 size={25} />
                <span>Development</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CAPABILITY STRIP */}

      <section className="lts-strip">
        <div><BrainCircuit /> AI Automation</div>
        <div><Code2 /> Custom Software</div>
        <div><GraduationCap /> Enterprise LMS</div>
        <div><TrendingUp /> Digital Growth</div>
      </section>

      {/* INTRODUCTION */}

      <section className="lts-section">
        <div className="lts-container lts-split">
          <div>
            <span className="lts-eyebrow">
              TECHNOLOGY BUILT AROUND YOU
            </span>
            <h2>
              Real business challenges deserve
              intelligent technology.
            </h2>
          </div>

          <div>
            <p>
              LearnifyOps combines education, technology and
              business innovation to help organisations build
              more capable digital operations.
            </p>
            <p>
              Our tools support the LearnifyOps student ecosystem,
              while our technology services help businesses develop
              software, automate processes and build sustainable
              digital infrastructure.
            </p>
          </div>
        </div>
      </section>

      {/* TOOLS */}

      <section className="lts-section lts-soft">
        <div className="lts-container">
          <div className="lts-heading">
            <span className="lts-eyebrow">OUR TOOLS</span>
            <h2>Technology that simplifies operations.</h2>
            <p>
              Explore tools designed around education,
              career development and institutional management.
            </p>
          </div>

          <div className="lts-tools-grid">
            {tools.map((tool) => {
              const Icon = tool.icon;

              return (
                <article
                  className="lts-tool-card"
                  key={tool.title}
                >
                  <div className="lts-icon">
                    <Icon size={29} />
                  </div>

                  <h3>{tool.title}</h3>
                  <p>{tool.text}</p>

                  <div className="lts-feature-list">
                    {tool.features.map((feature) => (
                      <span key={feature}>
                        <CheckCircle2 size={16} />
                        {feature}
                      </span>
                    ))}
                  </div>

                  <button
                    className="lts-text-btn"
                    onClick={contactTeam}
                  >
                    Learn More <ArrowRight size={17} />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SERVICES */}

      <section
        className="lts-section"
        id="lts-services"
      >
        <div className="lts-container">
          <div className="lts-heading">
            <span className="lts-eyebrow">
              OUR TECHNOLOGY SERVICES
            </span>

            <h2>
              Digital solutions built for business growth.
            </h2>

            <p>
              From initial strategy to development and deployment,
              explore technology solutions tailored to your objectives.
            </p>
          </div>

          <div className="lts-services-grid">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <article
                  className="lts-service-card"
                  key={service.title}
                >
                  <div className="lts-card-top">
                    <div className="lts-icon">
                      <Icon size={27} />
                    </div>
                    <span>0{index + 1}</span>
                  </div>

                  <h3>{service.title}</h3>
                  <p>{service.text}</p>

                  <div className="lts-feature-list">
                    {service.features.map((feature) => (
                      <span key={feature}>
                        <CheckCircle2 size={16} />
                        {feature}
                      </span>
                    ))}
                  </div>

                  <button
                    className="lts-text-btn"
                    onClick={contactTeam}
                  >
                    Discuss This Service
                    <ArrowRight size={17} />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* AI TRANSFORMATION */}

      <section className="lts-section lts-dark">
        <div className="lts-container lts-split">
          <div>
            <span className="lts-eyebrow">
              AI-POWERED BUSINESS TRANSFORMATION
            </span>

            <h2>
              Less repetitive work.
              More meaningful results.
            </h2>

            <p>
              Explore how artificial intelligence and automation
              can simplify business workflows, improve access to
              information and support smarter decision-making.
            </p>

            <div className="lts-feature-list">
              {[
                "Intelligent customer support",
                "Automated business workflows",
                "AI-assisted knowledge systems",
                "Data-driven decision support",
                "Generative AI integrations"
              ].map((item) => (
                <span key={item}>
                  <CheckCircle2 size={19} />
                  {item}
                </span>
              ))}
            </div>

            <button
              className="lts-btn"
              onClick={contactTeam}
            >
              Explore AI Solutions
              <ArrowRight size={18} />
            </button>
          </div>

          <img
            className="lts-section-image"
            src="/assets/hero-dashboard.webp"
            alt="Digital technology and business dashboard"
            loading="lazy"
            decoding="async"
          />
        </div>
      </section>

      {/* INDUSTRIES */}

      <section className="lts-section lts-soft">
        <div className="lts-container">
          <div className="lts-heading">
            <span className="lts-eyebrow">
              INDUSTRIES WE SERVE
            </span>
            <h2>Built for ambitious organisations.</h2>
          </div>

          <div className="lts-industry-grid">
            {industries.map((industry) => {
              const Icon = industry.icon;

              return (
                <article key={industry.title}>
                  <Icon size={38} />
                  <h3>{industry.title}</h3>
                  <p>{industry.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* TECHNOLOGY STACK */}

      <section className="lts-section">
        <div className="lts-container">
          <div className="lts-heading">
            <span className="lts-eyebrow">
              TECHNOLOGY & DEVELOPMENT
            </span>
            <h2>Modern technology. Practical solutions.</h2>
            <p>
              Technology selection depends on your project's
              architecture, requirements and scalability goals.
            </p>
          </div>

          <div className="lts-stack">
            {[
              "React",
              "Next.js",
              "Node.js",
              "TypeScript",
              "MongoDB",
              "REST APIs",
              "AI Integrations",
              "Cloud Infrastructure"
            ].map((technology) => (
              <div key={technology}>
                <Code2 size={23} />
                {technology}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DEVELOPMENT PROCESS */}

      <section className="lts-section lts-soft">
        <div className="lts-container">
          <div className="lts-heading">
            <span className="lts-eyebrow">
              HOW WE WORK
            </span>
            <h2>From your idea to a digital solution.</h2>
          </div>

          <div className="lts-process">
            {process.map((step, index) => (
              <article key={step.title}>
                <div className="lts-process-number">
                  0{index + 1}
                </div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY LEARNIFYOPS */}

      <section className="lts-section">
        <div className="lts-container">
          <div className="lts-heading">
            <span className="lts-eyebrow">
              WHY LEARNIFYOPS
            </span>
            <h2>Technology with a business-first approach.</h2>
          </div>

          <div className="lts-industry-grid">
            <article>
              <Target size={38} />
              <h3>Tailored Solutions</h3>
              <p>Built around your actual business requirements.</p>
            </article>

            <article>
              <ShieldCheck size={38} />
              <h3>Security-conscious</h3>
              <p>Security considerations throughout development.</p>
            </article>

            <article>
              <Zap size={38} />
              <h3>Performance Focused</h3>
              <p>Efficient architecture and lightweight experiences.</p>
            </article>

            <article>
              <Laptop size={38} />
              <h3>Scalable Technology</h3>
              <p>Solutions designed with future business needs in mind.</p>
            </article>
          </div>
        </div>
      </section>

      {/* FAQ */}

      <section className="lts-section lts-soft">
        <div className="lts-container lts-faq">
          <div className="lts-heading">
            <span className="lts-eyebrow">FAQ</span>
            <h2>Frequently asked questions.</h2>
          </div>

          {faqs.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}

      <section className="lts-final">
        <span className="lts-eyebrow">
          LET'S BUILD SOMETHING TOGETHER
        </span>

        <h2>Your Vision. Our Technology.</h2>

        <p>
          Tell us about your business challenges,
          technology requirements and next big idea.
        </p>

        <button
          className="lts-btn"
          onClick={contactTeam}
        >
          Discuss Your Project
          <ArrowRight size={20} />
        </button>
      </section>

    </div>
  );
}
