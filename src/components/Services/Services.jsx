
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  FaCode,
  FaServer,
  FaDatabase,
  FaLayerGroup,
  FaWhatsapp,
  FaCheck,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";

// ============================================
// CONFIGURATION
// ============================================

const WHATSAPP_NUMBER = "923463527828";

const servicesData = [
  {
    id: "web-dev",
    number: "01",
    icon: FaCode,
    title: "Full-Stack Web Applications",
    tagline: "REACT / NEXT.JS / NODE.JS",
    description:
      "Need more than a basic website? I build custom web applications that bring your business processes, data, and users into one working system.",
    features: [
      "Custom Web Applications",
      "Frontend & Backend",
      "API Integrations",
    ],
  },
  {
    id: "admin-tools",
    number: "02",
    icon: FaServer,
    title: "Admin Panels & Dashboards",
    tagline: "BUSINESS MANAGEMENT SYSTEMS",
    description:
      "Replace scattered spreadsheets and repetitive manual tasks with a dashboard built around how your business actually operates.",
    features: [
      "Admin Dashboards",
      "Role-Based Access",
      "Workflow Management",
    ],
  },
  {
    id: "backend-api",
    number: "03",
    icon: FaDatabase,
    title: "Backend & Database Development",
    tagline: "NODE.JS / EXPRESS / DATABASES",
    description:
      "I develop the backend systems behind your application, from user authentication and APIs to database structure and business logic.",
    features: [
      "Secure Authentication",
      "Database Design",
      "REST APIs",
    ],
  },
  {
    id: "ui-frontend",
    number: "04",
    icon: FaLayerGroup,
    title: "Frontend Development",
    tagline: "REACT / NEXT.JS / TAILWIND",
    description:
      "Already have a design or an existing product? I turn it into a responsive, interactive interface that works across desktop and mobile.",
    features: [
      "Responsive Websites",
      "Design Implementation",
      "Interactive UI",
    ],
  },
];

const scopeOptions = [
  "MVP / Basic Scope",
  "Full-Scale Web App",
  "Custom / Enterprise",
];

const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.5, ease: "easeOut" },
};

// ============================================
// SERVICES PAGE
// ============================================

export default function Services() {
  const [selectedServiceId, setSelectedServiceId] =
    useState("web-dev");

  const [scope, setScope] = useState(
    "MVP / Basic Scope"
  );

  const selectedService =
    servicesData.find(
      (service) => service.id === selectedServiceId
    ) || servicesData[0];

  // Open WhatsApp with selected service details.
  const handleWhatsAppInquiry = () => {
    const message = [
      "Hi Osama, I came across your portfolio.",
      "",
      "I'd like to discuss a project.",
      `Service: ${selectedService.title}`,
      `Estimated scope: ${scope}`,
      "",
      "Can we discuss the requirements?",
    ].join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="min-h-screen bg-[#0B0D0C] text-[#F2F3EE]">
      <section className="pb-20 pt-16 lg:pb-28 lg:pt-24">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">

          {/* =====================================
              PAGE INTRODUCTION
          ===================================== */}

          <div className="mb-14">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-2 w-2 bg-[#B8ED55]" />

              <span className="font-tech text-[11px] uppercase tracking-[0.14em] text-[#B8ED55]">
                WHAT I DO
              </span>

              <span className="h-px w-12 bg-[#354035]" />
            </div>

            <motion.div
              {...reveal}
              className="grid gap-7 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16"
            >
              <h1 className="font-tech text-[clamp(2.5rem,5.8vw,5.5rem)] font-medium leading-[1.1] tracking-[-0.06em]">
                Services
                <br />
                <span className="text-[#B8ED55]">
                  & Solutions.
                </span>
              </h1>

              <p className="max-w-xl text-[15px] leading-8 text-[#9CA59E]">
                Whether you need a customer-facing
                application, a better way to manage
                operations, or a reliable backend, I
                focus on building software around
                your actual requirements.
              </p>
            </motion.div>
          </div>

          {/* =====================================
              SERVICE SELECTION
          ===================================== */}

          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#2D342F] pb-5">
            <h2 className="font-tech text-[13px] uppercase tracking-[0.08em] text-[#F2F3EE]">
              Explore Services
            </h2>

            <span className="font-tech text-[10px] text-[#73816F]">
              SELECT A SERVICE TO GET STARTED
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {servicesData.map((service, index) => {
              const Icon = service.icon;
              const isSelected =
                selectedServiceId === service.id;

              return (
                <motion.button
                  key={service.id}
                  type="button"
                  {...reveal}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.06,
                  }}
                  onClick={() =>
                    setSelectedServiceId(service.id)
                  }
                  aria-pressed={isSelected}
                  className={`group flex min-h-[310px] w-full cursor-pointer flex-col items-start border p-6 text-left transition-colors duration-300 sm:p-8 ${
                    isSelected
                      ? "border-[#B8ED55] bg-[#1A2018]"
                      : "border-[#2D342F] bg-[#151816] hover:border-[#73816F]"
                  }`}
                >
                  {/* Number, icon and selection */}
                  <div className="mb-8 flex w-full items-center justify-between">
                    <div className="flex items-center gap-4">
                      <span className="font-tech text-[11px] text-[#B8ED55]">
                        / {service.number}
                      </span>

                      <span className="h-px w-8 bg-[#354035]" />

                      <Icon
                        className="text-[19px] text-[#C8D0C4]"
                        aria-hidden="true"
                      />
                    </div>

                    <span
                      className={`flex items-center gap-2 font-tech text-[10px] tracking-[0.08em] ${
                        isSelected
                          ? "text-[#B8ED55]"
                          : "text-[#73816F]"
                      }`}
                    >
                      {isSelected && (
                        <FaCheck aria-hidden="true" />
                      )}

                      {isSelected ? "SELECTED" : "SELECT"}
                    </span>
                  </div>

                  {/* Service information */}
                  <h3 className="font-tech text-[20px] font-medium leading-snug tracking-[-0.03em] text-[#F2F3EE]">
                    {service.title}
                  </h3>

                  <p className="mt-3 font-tech text-[10px] uppercase tracking-[0.08em] text-[#B8ED55]">
                    {service.tagline}
                  </p>

                  <p className="mt-5 text-[13px] leading-7 text-[#9CA59E]">
                    {service.description}
                  </p>

                  {/* Service capabilities */}
                  <div className="mt-auto flex flex-wrap gap-2 pt-7">
                    {service.features.map((feature) => (
                      <span
                        key={feature}
                        className="border border-[#394339] px-3 py-2 font-tech text-[10px] text-[#C8D0C4]"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* =====================================
              PROJECT INQUIRY
          ===================================== */}

          <motion.section
            {...reveal}
            className="mt-12 overflow-hidden border border-[#354035] bg-[#151816]"
            aria-labelledby="project-inquiry-heading"
          >
            <div className="grid lg:grid-cols-[minmax(0,1fr)_320px]">

              {/* Project details */}
              <div className="p-6 sm:p-9 lg:p-11">
                <div className="mb-7 flex items-center gap-3">
                  <span className="h-2 w-2 bg-[#B8ED55]" />

                  <span className="font-tech text-[10px] uppercase tracking-[0.13em] text-[#B8ED55]">
                    START A CONVERSATION
                  </span>
                </div>

                <h2
                  id="project-inquiry-heading"
                  className="font-tech text-[clamp(1.5rem,3vw,2.5rem)] font-medium leading-tight tracking-[-0.05em]"
                >
                  Let's talk about
                  <br />

                  <span className="text-[#B8ED55]">
                    {selectedService.title}.
                  </span>
                </h2>

                <p className="mt-5 max-w-xl text-[13px] leading-7 text-[#9CA59E]">
                  Select the approximate size of your
                  project. I'll include your chosen
                  service and scope in the WhatsApp
                  message so we can start with the
                  right context.
                </p>

                {/* Scope selector */}
                <div className="mt-9">
                  <h3 className="mb-4 font-tech text-[10px] uppercase tracking-[0.12em] text-[#9CA59E]">
                    PROJECT SCOPE
                  </h3>

                  <div className="flex flex-wrap gap-3">
                    {scopeOptions.map((option) => {
                      const isActive = scope === option;

                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setScope(option)}
                          aria-pressed={isActive}
                          className={`min-h-11 cursor-pointer border px-4 py-3 font-tech text-[10px] transition-colors duration-200 ${
                            isActive
                              ? "border-[#B8ED55] bg-[#B8ED55] font-semibold text-[#0B0D0C]"
                              : "border-[#3A453C] text-[#ADB8A8] hover:border-[#B8ED55] hover:text-[#F2F3EE]"
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Contact panel */}
              <div className="flex flex-col justify-between gap-10 border-t border-[#354035] p-6 sm:p-9 lg:border-l lg:border-t-0">
                <div>
                  <span className="font-tech text-[10px] uppercase tracking-[0.13em] text-[#73816F]">
                    DIRECT CONTACT
                  </span>

                  <h3 className="mt-5 font-tech text-[20px] font-medium leading-snug text-[#F2F3EE]">
                    Have something
                    <br />
                    in mind?
                  </h3>

                  <p className="mt-4 text-[13px] leading-7 text-[#9CA59E]">
                    Share what you're trying to build,
                    the problem you're solving, and
                    where you currently stand.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleWhatsAppInquiry}
                  className="group flex min-h-12 w-full cursor-pointer items-center justify-between gap-3 bg-[#B8ED55] px-5 py-4 font-tech text-[11px] font-semibold text-[#0B0D0C] transition-colors duration-300 hover:bg-[#D4FF82]"
                >
                  <span className="flex items-center gap-3">
                    <FaWhatsapp
                      className="text-[19px]"
                      aria-hidden="true"
                    />

                    DISCUSS PROJECT
                  </span>

                  <FaArrowUpRightFromSquare
                    size={14}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </motion.section>

          {/* =====================================
              BOTTOM NAVIGATION
          ===================================== */}

          <div className="mt-8 flex flex-wrap items-center justify-between gap-5">
            <span className="font-tech text-[10px] uppercase tracking-[0.1em] text-[#73816F]">
              CUSTOM WEB DEVELOPMENT / BUSINESS SOLUTIONS
            </span>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 font-tech text-[11px] text-[#B8ED55] transition-colors hover:text-[#D4FF82]"
            >
              OTHER INQUIRY

              <FaArrowUpRightFromSquare
                size={12}
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
