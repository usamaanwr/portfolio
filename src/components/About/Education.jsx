
import React from "react";
import { motion } from "framer-motion";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";

const educationData = [
  {
    id: "01",
    degree: "BS Computer Science",
    institute: "Virtual University of Pakistan",
    year: "2026 — Present",
    status: "In Progress",
    type: "University Education",
  },
  {
    id: "02",
    degree: "Full Stack MERN Development",
    institute: "Saylani Mass IT Training (SMIT)",
    year: "2026",
    status: "Completed",
    type: "Professional Training",
  },
  {
    id: "03",
    degree: "Intermediate (Pre-Engineering)",
    institute: "Ziauddin Examination Board",
    year: "2023",
    status: "Completed",
    type: "Higher Secondary",
  },
  {
    id: "04",
    degree: "Matriculation (Science)",
    institute: "Board of Secondary Education Karachi",
    year: "2018",
    status: "Completed",
    type: "Secondary Education",
  },
];

const Education = () => {
  return (
    <section
      id="education"
      className="relative border-t border-[#2D342F] bg-[#0B0D0C] py-20 text-[#F2F3EE] lg:py-28"
    >
      {/* Shared width and horizontal alignment */}
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">

        {/* Section label */}
        <div className="mb-12 flex items-center gap-3">
          <span className="font-tech text-xs text-[#B8ED55]">
            // 03
          </span>

          <span className="font-tech text-[11px] uppercase tracking-[0.15em] text-[#9CA59E]">
            ACADEMIC BACKGROUND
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
            className="font-tech text-[clamp(2.2rem,4vw,3.7rem)] font-medium leading-[1.15] tracking-[-0.055em]"
          >
            Education
            <br />
            <span className="text-[#B8ED55]">
              & Certifications.
            </span>
          </motion.h2>

          <p className="max-w-[520px] self-end text-[15px] leading-8 text-[#9CA59E]">
            My academic background and technical training
            have helped me build a foundation in programming,
            software development, and practical problem-solving.
          </p>
        </div>

        {/* Education timeline */}
        <div className="border-t border-[#2D342F]">
          {educationData.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: index * 0.07,
              }}
              className="group grid gap-4 border-b border-[#2D342F] px-2 py-7 transition-colors duration-300 hover:bg-[#151816] sm:px-5 lg:grid-cols-[70px_minmax(0,1fr)_190px] lg:items-center lg:gap-8"
            >
              {/* Number */}
              <div className="font-tech text-[18px] text-[#B8ED55]">
                {item.id}
              </div>

              {/* Education content */}
              <div>
                <p className="mb-2 font-tech text-[10px] uppercase tracking-[0.15em] text-[#829087]">
                  {item.type}
                </p>

                <h3 className="font-tech text-[17px] font-medium text-[#F2F3EE] transition-colors group-hover:text-[#B8ED55] sm:text-[19px]">
                  {item.degree}
                </h3>

                <p className="mt-2 text-[13px] text-[#9CA59E]">
                  {item.institute}
                </p>
              </div>

              {/* Year and status */}
              <div className="flex items-center justify-between gap-4 lg:flex-col lg:items-end">
                <span className="font-tech text-[12px] text-[#D1D9CE]">
                  {item.year}
                </span>

                <span
                  className={`inline-flex items-center gap-2 font-tech text-[10px] uppercase tracking-[0.08em] ${
                    item.status === "In Progress"
                      ? "text-[#B8ED55]"
                      : "text-[#87948A]"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      item.status === "In Progress"
                        ? "bg-[#B8ED55]"
                        : "bg-[#69776D]"
                    }`}
                  />

                  {item.status}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="font-tech text-[10px] uppercase tracking-[0.13em] text-[#718075]">
            CONTINUOUS LEARNING / PROFESSIONAL DEVELOPMENT
          </p>

          <a
            href="#skills"
            className="group inline-flex items-center gap-2 font-tech text-[11px] text-[#B8ED55] transition-colors hover:text-[#D4FF82]"
          >
            EXPLORE MY SKILLS
            <span
              aria-hidden="true"
              className="text-base transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            >
              ↗
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Education;
