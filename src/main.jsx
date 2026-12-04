
"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

import { createRouteHelpers } from "./hooks/useRoute.js";

import Header from "./components/layout/Header.jsx";
import Footer from "./components/layout/Footer.jsx";
import FloatingContact from "./components/FloatingContact.jsx";
import HomePage from "./views/HomePage.jsx";

import {
  britInstituteUrl,
  getUniversityByPath,
  logo,
  megaMenus,
  navItems
} from "./data/siteContent.js";

// PAGE-WISE LAZY LOADING

const BusinessPage = dynamic(
  () => import("./views/BusinessPage.jsx")
);

const ToolsServicesPage = dynamic(
  () => import("./views/ToolsServicesPage.jsx")
);

const Doctoral = dynamic(
  () => import("./views/Doctoral.jsx")
);

const SearchPage = dynamic(
  () => import("./views/SearchPage.jsx")
);

const AdmissionsPage = dynamic(
  () => import("./views/ProgramPages.jsx")
    .then((m) => m.AdmissionsPage)
);

const ContactPage = dynamic(
  () => import("./views/ProgramPages.jsx")
    .then((m) => m.ContactPage)
);

const CurriculumPage = dynamic(
  () => import("./views/ProgramPages.jsx")
    .then((m) => m.CurriculumPage)
);

const ExperiencePage = dynamic(
  () => import("./views/ProgramPages.jsx")
    .then((m) => m.ExperiencePage)
);

const PartnershipPage = dynamic(
  () => import("./views/ProgramPages.jsx")
    .then((m) => m.PartnershipPage)
);

const ProgramPage = dynamic(
  () => import("./views/ProgramPages.jsx")
    .then((m) => m.ProgramPage)
);

const UniversityDetailPage = dynamic(
  () => import("./components/content/UniversitySections.jsx")
    .then((m) => m.UniversityDetailPage)
);

const DownloadGateModal = dynamic(
  () => import("./components/content/AdmissionsSections.jsx")
    .then((m) => m.DownloadGateModal),
  { ssr: false }
);

// ROUTE CONFIGURATION

const useRoute = createRouteHelpers({
  navItems,
  getUniversityByPath
});

const pages = {
  "/": HomePage,
  "/program": ProgramPage,
  "/curriculum": CurriculumPage,
  "/experience": ExperiencePage,
  "/admissions": AdmissionsPage,
  "/business": BusinessPage,
  "/tools-services": ToolsServicesPage,
  "/partnership": PartnershipPage,
  "/contact": ContactPage,
  "/doctoral": Doctoral,
  "/search": SearchPage
};

export default function App({ initialPath = "/" }) {

  const { path, navigate } = useRoute(initialPath);

  const [formStatus, setFormStatus] = useState("");
  const [formState, setFormState] = useState("idle");
  const [cookieDismissed, setCookieDismissed] = useState(true);
  const [downloadRequest, setDownloadRequest] = useState(null);

  // COOKIE NOTICE

  useEffect(() => {
    setCookieDismissed(
      localStorage.getItem("learnifyops-cookie-note") === "dismissed"
    );
  }, []);

  // LIGHTWEIGHT SCROLL REVEAL

  useEffect(() => {
    const main = document.getElementById("main");

    if (!main) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      const showElements = () => {
        main.querySelectorAll(".reveal").forEach((element) => {
          element.classList.add("visible");
        });
      };

      showElements();

      const mutation = new MutationObserver(showElements);

      mutation.observe(main, {
        childList: true,
        subtree: true
      });

      return () => mutation.disconnect();
    }

    const observed = new WeakSet();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05 }
    );

    const observeElements = () => {
      main.querySelectorAll(".reveal:not(.visible)")
        .forEach((element) => {
          if (!observed.has(element)) {
            observed.add(element);
            observer.observe(element);
          }
        });
    };

    observeElements();

    // Handles content arriving from dynamic page imports.
    const mutation = new MutationObserver(observeElements);

    mutation.observe(main, {
      childList: true,
      subtree: true
    });

    return () => {
      observer.disconnect();
      mutation.disconnect();
    };
  }, [path]);

  // PAGE TITLE

  useEffect(() => {
    const university = getUniversityByPath(path);

    const page =
      university?.name ||
      navItems.find(([, route]) => route === path)?.[0] ||
      "Home";

    document.title =
      path === "/"
        ? "Doctor of Business Administration (DBA) | LearnifyOps"
        : `${page} | LearnifyOps`;
  }, [path]);

  // DOWNLOAD MODAL

  useEffect(() => {
    const openDownloadGate = (event) => {
      setDownloadRequest(event.detail);
    };

    window.addEventListener(
      "learnifyops:download-gate",
      openDownloadGate
    );

    return () => {
      window.removeEventListener(
        "learnifyops:download-gate",
        openDownloadGate
      );
    };
  }, []);

  // EXISTING ENQUIRY API

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (formState === "saving") return;

    setFormState("saving");
    setFormStatus("Submitting your profile inquiry...");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: formData.get("name")?.toString().trim(),
      email: formData.get("email")?.toString().trim(),
      phone: formData.get("phone")?.toString().trim(),
      interest: formData.get("type")?.toString(),
      message: formData.get("message")?.toString().trim(),
      consent: formData.get("consent") === "on"
    };

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Unable to process your inquiry."
        );
      }

      setFormState("success");

      setFormStatus(
        `Thank you. Your inquiry has been received. Reference ID: ${result.enquiryId}`
      );

      form.reset();

    } catch (error) {

      setFormState("error");

      setFormStatus(
        error.message || "Could not process your inquiry. Please try again."
      );

    }
  };

  const contactProps = {
    handleSubmit,
    formState,
    formStatus
  };

  const universityPage = getUniversityByPath(path);

  // Render only the active page.
  const ActivePage = pages[path] || HomePage;

  const dismissCookies = () => {
    localStorage.setItem(
      "learnifyops-cookie-note",
      "dismissed"
    );

    setCookieDismissed(true);
  };

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Header
        path={path}
        navigate={navigate}
        megaMenus={megaMenus}
        logo={logo}
        britInstituteUrl={britInstituteUrl}
      />

      <main id="main">

        {universityPage ? (
          <UniversityDetailPage
            navigate={navigate}
            university={universityPage}
          />
        ) : (
          <ActivePage
            navigate={navigate}
            contactProps={contactProps}
          />
        )}

      </main>

      {downloadRequest && (
        <DownloadGateModal
          request={downloadRequest}
          onClose={() => setDownloadRequest(null)}
        />
      )}

      {!cookieDismissed && (
        <div
          className="cookie-note"
          role="region"
          aria-label="Cookie notice"
        >
          <p>
            <strong>GDPR Statement:</strong> This website
            uses local storage exclusively for session
            performance. No marketing cookies are active.
          </p>

          <button
            type="button"
            onClick={dismissCookies}
          >
            OK
          </button>
        </div>
      )}

      <Footer
        navigate={navigate}
        logo={logo}
      />

      <FloatingContact
        hidden={Boolean(downloadRequest)}
        cookieNoticeVisible={!cookieDismissed}
      />
    </>
  );
}
