
import React, { useState } from "react";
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

const WHATSAPP_NUMBER = "923463527828";

const servicesData = [
  {
    id: "web-dev",
    number: "01",
    icon: FaCode,
    title: "Full-Stack Web Apps",
    tagline: "REACT / NEXT.JS / NODE.JS",
    description:
      "Custom web applications with responsive interfaces, secure APIs, and database integrations. From business platforms to MVPs and SaaS products.",
    features: [
      "Custom UI/UX",
      "REST API Integration",
      "Database Design",
    ],
  },
  {
    id: "admin-tools",
    number: "02",
    icon: FaServer,
    title: "Internal Tools & Dashboards",
    tagline: "BUSINESS OPERATIONS",
    description:
      "Management dashboards and internal systems for handling records, user roles, data visibility, and everyday business workflows.",
    features: [
      "Admin Dashboards",
      "Role-Based Access",
      "Custom Workflows",
    ],
  },
  {
    id: "backend-api",
    number: "03",
    icon: FaDatabase,
    title: "Backend & Database Development",
    tagline: "NODE.JS / EXPRESS / DATABASES",
    description:
      "Backend APIs, authentication flows, database schemas, and server-side functionality designed around application requirements.",
    features: [
      "JWT Authentication",
      "Database Modeling",
      "API Development",
    ],
  },
  {
    id: "ui-frontend",
    number: "04",
    icon: FaLayerGroup,
    title: "Modern Frontend Development",
    tagline: "REACT / NEXT.JS / TAILWIND",
    description:
      "Responsive websites and interactive web interfaces built from product requirements or existing designs.",
    features: [
      "Responsive Layouts",
      "Reusable Components",
      "Interactive Interfaces",
    ],
  },
];

const scopeOptions = [
  "MVP / Basic Scope",
  "Full-Scale Web App",
  "Custom / Enterprise",
];

const Services = () => {
  const [selectedServiceId, setSelectedServiceId] =
    useState("web-dev");

  const [scope, setScope] =
    useState("MVP / Basic Scope");

  const selectedService =
    servicesData.find(
      (service) => service.id === selectedServiceId
    ) || servicesData[0];

  const handleWhatsAppOrder = () => {
    const message =
      `Hi Osama, I visited your portfolio and would like to discuss a project.\n\n` +
      `Service: ${selectedService.title}\n` +
      `Estimated Scope: ${scope}\n\n` +
      `Can we discuss the requirements and next steps?`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="services"
      className="relative border-t border-[#2D342F] bg-[#0B0D0C] px-6 py-20 text-[#F2F3EE] sm:px-10 lg:px-16 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section identifier */}
        <div className="mb-12 flex items-center gap-3">
          <span className="font-tech text-xs text-[#B8ED55]">
            // 06
          </span>

          <span className="font-tech text-[11px] uppercase tracking-[0.15em] text-[#9CA59E]">
            WHAT I CAN BUILD
          </span>

          <span className="ml-3 h-px w-14 bg-[#2D342F]" />
        </div>

        {/* Heading */}
        <div className="mb-14 grid gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-tech text-[clamp(2.3rem,4.5vw,4rem)] font-medium leading-[1.15] tracking-[-0.055em]"
          >
            Services
            <br />
            <span className="text-[#B8ED55]">
              & Solutions.
            </span>
          </motion.h2>

          <p className="max-w-[530px] self-end text-[15px] leading-8 text-[#9CA59E]">
            From responsive business websites to full-stack
            applications and internal tools. Select a service
            and share an estimated project scope to start
            a direct conversation.
          </p>
        </div>

        {/* Selectable service rows */}
        <div className="grid gap-4 md:grid-cols-2">
          {servicesData.map((service, index) => {
            const Icon = service.icon;
            const isSelected =
              selectedServiceId === service.id;

            return (
              <motion.button
                key={service.id}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.07,
                }}
                onClick={() =>
                  setSelectedServiceId(service.id)
                }
                aria-pressed={isSelected}
                className={`
                  group relative flex min-h-[285px]
                  cursor-pointer flex-col items-start
                  border p-6 text-left
                  transition-colors duration-300
                  sm:p-8
                  ${
                    isSelected
                      ? "border-[#B8ED55] bg-[#1A2018]"
                      : "border-[#2D342F] bg-[#151816]/50 hover:border-[#748B59]"
                  }
                `}
              >
                {/* Top row */}
                <div className="mb-7 flex w-full items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className="font-tech text-[11px] text-[#B8ED55]">
                      / {service.number}
                    </span>

                    <span className="h-px w-8 bg-[#3B453C]" />

                    <Icon
                      aria-hidden="true"
                      className="text-[18px] text-[#CBD5C6]"
                    />
                  </div>

                  {isSelected ? (
                    <span className="flex items-center gap-2 font-tech text-[10px] tracking-[0.08em] text-[#B8ED55]">
                      <FaCheck aria-hidden="true" />
                      SELECTED
                    </span>
                  ) : (
                    <span className="font-tech text-[10px] tracking-[0.08em] text-[#849184]">
                      SELECT ↗
                    </span>
                  )}
                </div>

                {/* Content */}
                <h3 className="font-tech text-[19px] font-medium leading-7 tracking-[-0.03em] text-[#F2F3EE] sm:text-[21px]">
                  {service.title}
                </h3>

                <p className="mt-2 font-tech text-[10px] uppercase tracking-[0.08em] text-[#B8ED55]">
                  {service.tagline}
                </p>

                <p className="mt-5 max-w-[480px] text-[13px] leading-7 text-[#9CA59E]">
                  {service.description}
                </p>

                {/* Feature tags */}
                <div className="mt-auto flex flex-wrap gap-2 pt-7">
                  {service.features.map((feature) => (
                    <span
                      key={feature}
                      className="border border-[#394339] px-2.5 py-1.5 font-tech text-[10px] text-[#B8C2B5]"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Interactive project inquiry */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 border border-[#3A4537] bg-[#151816]"
        >
          <div className="grid lg:grid-cols-[minmax(0,1fr)_260px]">
            {/* Brief details */}
            <div className="p-6 sm:p-9 lg:p-11">
              <div className="mb-7 flex items-center gap-3">
                <span className="h-2 w-2 bg-[#B8ED55]" />

                <span className="font-tech text-[10px] uppercase tracking-[0.13em] text-[#B8ED55]">
                  PROJECT INQUIRY
                </span>
              </div>

              <h3 className="font-tech text-[clamp(1.4rem,2.8vw,2.3rem)] font-medium leading-[1.3] tracking-[-0.04em]">
                Let's discuss your
                <br />
                <span className="text-[#B8ED55]">
                  {selectedService.title}
                </span>
              </h3>

              <p className="mt-4 max-w-[580px] text-[13px] leading-7 text-[#9CA59E]">
                Choose an estimated scope. Your selected
                service and scope will be included in the
                WhatsApp inquiry automatically.
              </p>

              {/* Scope selector */}
              <div className="mt-8">
                <p className="mb-4 font-tech text-[10px] uppercase tracking-[0.12em] text-[#9CA59E]">
                  ESTIMATED PROJECT SCOPE
                </p>

                <div className="flex flex-wrap gap-3">
                  {scopeOptions.map((option) => {
                    const isActive = scope === option;

                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setScope(option)}
                        aria-pressed={isActive}
                        className={`
                          cursor-pointer border px-4 py-3
                          font-tech text-[10px]
                          transition-all duration-200
                          ${
                            isActive
                              ? "border-[#B8ED55] bg-[#B8ED55] font-semibold text-[#0B0D0C]"
                              : "border-[#3A453C] text-[#ADB8A8] hover:border-[#B8ED55] hover:text-[#F2F3EE]"
                          }
                        `}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Contact action */}
            <div className="flex flex-col justify-between gap-8 border-t border-[#3A4537] p-6 sm:p-9 lg:border-l lg:border-t-0">
              <div>
                <p className="font-tech text-[10px] uppercase tracking-[0.13em] text-[#849184]">
                  DIRECT CONTACT
                </p>

                <p className="mt-3 text-[14px] leading-7 text-[#D0D8CB]">
                  Have a project in mind? Share the basics
                  and we can discuss the next steps.
                </p>
              </div>

              <button
                type="button"
                onClick={handleWhatsAppOrder}
                className="group flex cursor-pointer items-center justify-between gap-3 bg-[#B8ED55] px-5 py-4 font-tech text-[11px] font-semibold text-[#0B0D0C] transition-colors duration-300 hover:bg-[#D4FF82]"
              >
                <span className="flex items-center gap-3">
                  <FaWhatsapp
                    aria-hidden="true"
                    className="text-xl"
                  />
                  DISCUSS PROJECT
                </span>

                <span
                  aria-hidden="true"
                  className="text-lg transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  ↗
                </span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Bottom label */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          <span className="font-tech text-[10px] uppercase tracking-[0.12em] text-[#718075]">
            CUSTOM WEB DEVELOPMENT / BUSINESS SOLUTIONS
          </span>

          <a
            href="#contact"
            className="font-tech text-[11px] text-[#B8ED55] transition-colors hover:text-[#D4FF82]"
          >
            OTHER INQUIRY ↗
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
