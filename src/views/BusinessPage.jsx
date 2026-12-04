
import { useState, useRef } from "react";
import {
  ArrowRight,
  GraduationCap,
  BrainCircuit,
  Building2,
  Users,
  BookOpen,
  ChartNoAxesCombined,
  CheckCircle2,
  Globe2,
  Target,
  Layers,
  ShieldCheck
} from "lucide-react";

import { ENQUIRY_PROGRAMMES } from "../data/contactOptions.js";
import "./BusinessPage.css";

const programmes = [
  {
    icon: GraduationCap,
    title: "Executive DBA Programmes",
    description:
      "Develop senior leaders through research-driven Doctor of Business Administration pathways aligned with real-world organisational challenges.",
    image: "/assets/dba-executive-hero.webp"
  },
  {
    icon: BookOpen,
    title: "Doctoral & PhD Pathways",
    description:
      "Explore advanced academic and research opportunities for experienced professionals, subject to partner university eligibility requirements.",
    image: "/assets/dba-applied-research.webp"
  },
  {
    icon: BrainCircuit,
    title: "Artificial Intelligence & Gen AI",
    description:
      "Explore practical AI adoption, intelligent automation and emerging technologies to build future-ready business capabilities.",
    image: "/assets/learnifyops-ai-hero.png"
  },
  {
    icon: Building2,
    title: "University Partnerships",
    description:
      "Connect with academic institutions and explore collaborative education, research and professional development opportunities.",
    image: "/assets/dba-universities-hero-v2.webp"
  },
  {
    icon: Users,
    title: "Executive Leadership Development",
    description:
      "Build strategic thinking, management capabilities and research-led decision-making across your leadership teams.",
    image: "/assets/corporate-director.webp"
  },
  {
    icon: ChartNoAxesCombined,
    title: "Data & Digital Transformation",
    description:
      "Explore data-driven business strategies, digital innovation and analytical capabilities aligned with organisational priorities.",
    image: "/assets/hero-dashboard.webp"
  }
];

const developmentSteps = [
  {
    icon: Target,
    title: "Capability Assessment",
    text: "Understand your organisational goals, leadership requirements and workforce capability gaps."
  },
  {
    icon: Layers,
    title: "Learning Pathway Design",
    text: "Identify suitable academic, doctoral and professional learning pathways for your teams."
  },
  {
    icon: BookOpen,
    title: "Structured Learning",
    text: "Support employees through their selected academic and professional development programmes."
  },
  {
    icon: ChartNoAxesCombined,
    title: "Progress & Business Impact",
    text: "Review learning progress, capability development and alignment with your business objectives."
  }
];

const faqs = [
  {
    question: "Can our organisation sponsor employees for DBA programmes?",
    answer:
      "Yes. Organisations can explore suitable DBA pathways for eligible employees, subject to the selected university's admission requirements."
  },
  {
    question: "Can universities collaborate with LearnifyOps?",
    answer:
      "Universities and academic institutions can contact us to discuss potential academic partnerships, research collaboration and programme opportunities."
  },
  {
    question: "Can employees study alongside their full-time jobs?",
    answer:
      "Study flexibility depends on the selected programme, delivery model and partner university requirements."
  },
  {
    question: "Do you offer AI learning pathways for business teams?",
    answer:
      "We can discuss AI and digital learning requirements based on your team's experience, business objectives and available programmes."
  },
  {
    question: "Can learning pathways be customised?",
    answer:
      "We assess organisational needs and recommend suitable learning pathways based on programme availability and workforce requirements."
  },
  {
    question: "Who awards the doctoral qualification?",
    answer:
      "Doctoral qualifications are awarded by the relevant awarding institution. Awarding arrangements and recognition details should be reviewed before enrolment."
  },
  {
    question: "How much does corporate learning cost?",
    answer:
      "Pricing depends on the selected programme, cohort size, academic requirements and delivery arrangements."
  },
  {
    question: "How can we get started?",
    answer:
      "Submit a corporate enquiry and our team can discuss your organisation's requirements and suitable next steps."
  }
];

export default function BusinessPage({ navigate }) {
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");
  const submitting = useRef(false);

  const scrollToForm = () => {
    document
      .getElementById("business-consultation")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (submitting.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);

    const get = (name) =>
      String(data.get(name) || "").trim();

    const programme = ENQUIRY_PROGRAMMES.find(
      (item) => item.value === get("programme")
    );

    if (!programme || data.get("consent") !== "on") {
      setStatus("error");
      setMessage("Please complete all required fields.");
      return;
    }

    submitting.current = true;
    setStatus("saving");
    setMessage("");

    const payload = {
      name: `${get("firstName")} ${get("lastName")}`,
      email: get("email"),
      phone: get("phone"),
      interest: programme.interest,
      consent: true,
      message: [
        "Corporate Business Enquiry",
        `Organisation: ${get("company")}`,
        `Job Role: ${get("jobRole")}`,
        `Organisation Type: ${get("organisationType")}`,
        `Country: ${get("country")}`,
        `Employees: ${get("employees")}`,
        `Number of Learners: ${get("learners")}`,
        `Programme: ${get("programme")}`,
        `Marketing Consent: ${
          data.get("marketing") === "on" ? "Yes" : "No"
        }`,
        `Requirements: ${get("requirements")}`
      ].join("\n")
    };

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok || !result.enquiryId) {
        throw new Error(
          result.message || "Unable to submit your enquiry."
        );
      }

      setStatus("success");
      setMessage(
        `Thank you. Your corporate enquiry has been received. Reference: ${result.enquiryId}`
      );

      form.reset();
    } catch (error) {
      setStatus("error");
      setMessage(
        error.message || "Please try again."
      );
    } finally {
      submitting.current = false;
    }
  };

  return (
    <div className="lo-business">

      {/* HERO SECTION */}

      <section className="lob-hero">
        <div className="lob-hero-copy">
          <span className="lob-eyebrow">
            LEARNIFYOPS FOR BUSINESSES
          </span>
<h1>
  Developing Today's Leaders.
  <span> Shaping Tomorrow's Enterprises.</span>
</h1>

          <p>
            Empower your organisation through university-led
            education, executive doctorate pathways,
            artificial intelligence and future-ready
            leadership capabilities.
          </p>

          <button
            type="button"
            className="lob-btn"
            onClick={scrollToForm}
          >
            Book a Free Consultation
            <ArrowRight size={19} />
          </button>

          <div className="lob-hero-trust">
            <span>
              <CheckCircle2 size={17} />
              University-led pathways
            </span>

            <span>
              <CheckCircle2 size={17} />
              Personalised guidance
            </span>
          </div>
        </div>

        <div className="lob-hero-image">
          <img
            src="/assets/dba-executive-hero.webp"
            alt="Executive education and corporate leadership"
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </section>

      {/* CAPABILITY STRIP */}

      <section className="lob-trust-strip">
        <div>
          <GraduationCap />
          <span>Doctoral Education</span>
        </div>

        <div>
          <BrainCircuit />
          <span>AI & Innovation</span>
        </div>

        <div>
          <Globe2 />
          <span>University Partnerships</span>
        </div>

        <div>
          <Users />
          <span>Executive Development</span>
        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="lob-section">
        <div className="lob-container lob-intro-grid">

          <div>
            <span className="lob-eyebrow">
              WORKFORCE TRANSFORMATION
            </span>

            <h2>
              Develop your workforce faster than your
              business challenges evolve.
            </h2>
          </div>

          <div>
            <p>
              LearnifyOps bridges the gap between academic
              education and real-world business requirements.
              We help organisations explore advanced learning
              opportunities aligned with their strategic goals.
            </p>

            <p>
              From doctoral education and executive development
              to artificial intelligence and business research,
              our approach focuses on suitable learning pathways
              for ambitious professionals and organisations.
            </p>
          </div>

        </div>

        <div className="lob-container lob-value-grid">

          <article>
            <GraduationCap />
            <h3>Academic Excellence</h3>
            <p>
              Explore international university and doctoral
              education pathways.
            </p>
          </article>

          <article>
            <BrainCircuit />
            <h3>Future-Ready Skills</h3>
            <p>
              Build capabilities aligned with AI, innovation
              and digital transformation.
            </p>
          </article>

          <article>
            <Users />
            <h3>Stronger Leadership</h3>
            <p>
              Support strategic thinking and research-led
              leadership development.
            </p>
          </article>

        </div>
      </section>

      {/* PROGRAMMES */}

      <section className="lob-section lob-soft">
        <div className="lob-container">

          <div className="lob-heading">
            <span className="lob-eyebrow">
              OUR LEARNING SOLUTIONS
            </span>

            <h2>
              Start with your organisation's
              capability requirements.
            </h2>

            <p>
              Explore academic and professional learning
              pathways aligned with your business ambitions.
            </p>
          </div>

          <div className="lob-programme-grid">

            {programmes.map((programme) => {
              const Icon = programme.icon;

              return (
                <article
                  className="lob-programme"
                  key={programme.title}
                >
                  <img
                    src={programme.image}
                    alt={programme.title}
                    loading="lazy"
                    decoding="async"
                  />

                  <div className="lob-programme-body">
                    <div className="lob-icon">
                      <Icon size={25} />
                    </div>

                    <h3>{programme.title}</h3>

                    <p>{programme.description}</p>

                    <button
                      type="button"
                      className="lob-text-btn"
                      onClick={scrollToForm}
                    >
                      Discuss your requirements
                      <ArrowRight size={17} />
                    </button>
                  </div>
                </article>
              );
            })}

          </div>
        </div>
      </section>

      {/* UNIVERSITY PARTNERSHIPS */}

      <section className="lob-section">
        <div className="lob-container lob-split">

          <img
            className="lob-section-image"
            src="/assets/dba-universities-hero-v2.webp"
            alt="International university education"
            loading="lazy"
            decoding="async"
          />

          <div>
            <span className="lob-eyebrow">
              GLOBAL ACADEMIC NETWORK
            </span>

            <h2>
              Connecting academic excellence
              with business impact.
            </h2>

            <p>
              Explore university-led academic opportunities,
              doctoral pathways and potential institutional
              collaborations through LearnifyOps.
            </p>

            <div className="lob-check-list">

              {[
                "International university pathways",
                "Executive doctorate opportunities",
                "Research-led professional development",
                "Academic partnership discussions",
                "Personalised admissions guidance"
              ].map((item) => (
                <div key={item}>
                  <CheckCircle2 size={20} />
                  <span>{item}</span>
                </div>
              ))}

            </div>

            <button
              type="button"
              className="lob-btn"
              onClick={() => navigate("/partnership")}
            >
              Explore Partner Universities
              <ArrowRight size={18} />
            </button>
          </div>

        </div>
      </section>

      {/* BUSINESS VALUE */}

      <section className="lob-section lob-dark">
        <div className="lob-container lob-split">

          <div>
            <span className="lob-eyebrow">
              INVEST IN YOUR PEOPLE
            </span>

            <h2>
              Build capability from within,
              not just through hiring.
            </h2>

            <p>
              Recruiting new talent is not the only way
              to address a skills gap. Developing existing
              employees can help retain institutional knowledge
              while building long-term organisational capability.
            </p>

            <p>
              Explore how doctoral education, leadership
              development and applied AI learning can support
              your organisation's future strategy.
            </p>

            <button
              className="lob-btn"
              type="button"
              onClick={scrollToForm}
            >
              Build Your Learning Strategy
              <ArrowRight size={18} />
            </button>
          </div>

          <img
            className="lob-section-image"
            src="/assets/corporate-director.webp"
            alt="Corporate executive development"
            loading="lazy"
            decoding="async"
          />

        </div>
      </section>

      {/* FOUR STEPS */}

      <section className="lob-section">
        <div className="lob-container">

          <div className="lob-heading">
            <span className="lob-eyebrow">
              OUR APPROACH
            </span>

            <h2>
              Workforce development in four steps.
            </h2>

            <p>
              A structured approach to identifying and
              addressing your organisation's learning needs.
            </p>
          </div>

          <div className="lob-process-grid">

            {developmentSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <article
                  className="lob-process-card"
                  key={step.title}
                >
                  <span className="lob-step-number">
                    0{index + 1}
                  </span>

                  <Icon size={32} />

                  <h3>{step.title}</h3>

                  <p>{step.text}</p>
                </article>
              );
            })}

          </div>
        </div>
      </section>

      {/* LEARNING ECOSYSTEM */}

      <section className="lob-section lob-soft">
        <div className="lob-container lob-split">

          <img
            className="lob-section-image"
            src="/assets/hero-dashboard.webp"
            alt="Digital learning ecosystem"
            loading="lazy"
            decoding="async"
          />

          <div>
            <span className="lob-eyebrow">
              DIGITAL LEARNING
            </span>

            <h2>
              One learning ecosystem.
              Multiple opportunities.
            </h2>

            <p>
              Explore learning opportunities designed around
              academic progression, professional development
              and modern business requirements.
            </p>

            <div className="lob-check-list">

              {[
                "Structured academic learning",
                "Research and dissertation development",
                "Flexible programme options",
                "AI and business-focused pathways",
                "Academic and professional guidance",
                "Learning progress review"
              ].map((item) => (
                <div key={item}>
                  <CheckCircle2 size={20} />
                  <span>{item}</span>
                </div>
              ))}

            </div>
          </div>

        </div>
      </section>

      {/* CALL TO ACTION */}

      <section className="lob-banner">
        <div className="lob-container">
          <span className="lob-eyebrow">
            YOUR NEXT STEP
          </span>

          <h2>
            Invest in your people.
            Transform your organisation.
          </h2>

          <p>
            Discover your team's learning requirements
            in a free 30-minute consultation.
          </p>

          <button
            type="button"
            className="lob-btn"
            onClick={scrollToForm}
          >
            Speak to Our Team
            <ArrowRight size={18} />
          </button>
        </div>
      </section>

      {/* FAQ */}

      <section className="lob-section">
        <div className="lob-container lob-faq-wrap">

          <div className="lob-heading">
            <span className="lob-eyebrow">
              FREQUENTLY ASKED QUESTIONS
            </span>

            <h2>
              Corporate learning & development FAQs.
            </h2>
          </div>

          <div className="lob-faq">

            {faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}

          </div>
        </div>
      </section>

      {/* CORPORATE ENQUIRY FORM */}

      <section
        className="lob-section lob-soft"
        id="business-consultation"
      >
        <div className="lob-container lob-contact-grid">

          <div className="lob-contact-copy">

            <span className="lob-eyebrow">
              LET'S WORK TOGETHER
            </span>

            <h2>
              Discover your organisation's
              learning potential.
            </h2>

            <p>
              Speak with our team about executive doctorate
              pathways, university partnerships and AI-focused
              workforce development.
            </p>

            <div className="lob-check-list">

              <div>
                <CheckCircle2 size={20} />
                Free 30-minute consultation
              </div>

              <div>
                <CheckCircle2 size={20} />
                Personalised programme discussion
              </div>

              <div>
                <CheckCircle2 size={20} />
                No obligation to enrol
              </div>

            </div>

            <img
              className="lob-section-image"
              src="/assets/consultation.webp"
              alt="Corporate learning consultation"
              loading="lazy"
              decoding="async"
            />

          </div>

          <form
            className="lob-form"
            onSubmit={handleSubmit}
          >

            <h3>Request a Corporate Consultation</h3>

            <div className="lob-form-grid">

              <label>
                First Name *
                <input
                  name="firstName"
                  autoComplete="given-name"
                  required
                  maxLength={60}
                  placeholder="First name"
                />
              </label>

              <label>
                Last Name *
                <input
                  name="lastName"
                  autoComplete="family-name"
                  required
                  maxLength={60}
                  placeholder="Last name"
                />
              </label>

              <label>
                Business Email *
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@company.com"
                />
              </label>

              <label>
                Phone Number *
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  placeholder="+44"
                  maxLength={25}
                />
              </label>

              <label>
                Organisation *
                <input
                  name="company"
                  autoComplete="organization"
                  required
                  placeholder="Company or university"
                />
              </label>

              <label>
                Job Role *
                <input
                  name="jobRole"
                  autoComplete="organization-title"
                  required
                  placeholder="Your designation"
                />
              </label>

              <label>
                Organisation Type *
                <select name="organisationType" required>
                  <option value="">Select type</option>
                  <option>Corporate Organisation</option>
                  <option>University</option>
                  <option>Academic Institution</option>
                  <option>Government Organisation</option>
                  <option>Other</option>
                </select>
              </label>

              <label>
                Country *
                <input
                  name="country"
                  autoComplete="country-name"
                  required
                  placeholder="Country"
                />
              </label>

              <label>
                Number of Employees *
                <select name="employees" required>
                  <option value="">Select size</option>
                  <option>1–50</option>
                  <option>51–200</option>
                  <option>201–500</option>
                  <option>501–1000</option>
                  <option>1000+</option>
                </select>
              </label>

              <label>
                Number of Learners *
                <select name="learners" required>
                  <option value="">Select size</option>
                  <option>1–10</option>
                  <option>11–50</option>
                  <option>51–100</option>
                  <option>100+</option>
                </select>
              </label>

            </div>

            <label>
              Programme of Interest *
              <select name="programme" required>
                <option value="">
                  Select a programme
                </option>

                {ENQUIRY_PROGRAMMES.map((programme) => (
                  <option
                    key={programme.value}
                    value={programme.value}
                  >
                    {programme.value}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Your Organisation's Requirements
              <textarea
                name="requirements"
                rows={4}
                maxLength={1500}
                placeholder="Tell us about your learning objectives..."
              />
            </label>

            <label className="lob-consent">
              <input
                type="checkbox"
                name="consent"
                required
              />

              <span>
                I consent to LearnifyOps processing my
                enquiry details and contacting me regarding
                my organisation's requirements.
              </span>
            </label>

            <label className="lob-consent">
              <input
                type="checkbox"
                name="marketing"
              />

              <span>
                I agree to receive promotional updates
                from LearnifyOps.
              </span>
            </label>

            <button
              type="submit"
              className="lob-btn lob-submit"
              disabled={status === "saving"}
            >
              {status === "saving"
                ? "Submitting..."
                : "Request a Consultation"}

              <ArrowRight size={18} />
            </button>

            {message && (
              <p
                role="status"
                className={`lob-form-message ${status}`}
              >
                {message}
              </p>
            )}

            <small className="lob-secure">
              <ShieldCheck size={16} />
              Your information will be used to respond
              to your enquiry.
            </small>

          </form>

        </div>
      </section>

    </div>
  );
}
