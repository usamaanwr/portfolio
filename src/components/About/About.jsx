
import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";

/**
 * ABOUT DATA
 *
 * These highlights describe the main areas
 * of development experience.
 *
 * To update a highlight, edit its title
 * or description in this array.
 */
const highlights = [
  {
    number: "01",
    title: "Frontend Development",
    description:
      "Building responsive and user-friendly interfaces with React and modern CSS.",
  },
  {
    number: "02",
    title: "Backend Development",
    description:
      "Developing REST APIs, authentication systems, and database-driven functionality.",
  },
  {
    number: "03",
    title: "Real-World Projects",
    description:
      "Working on full-stack applications and websites based on practical requirements.",
  },
];

/**
 * REVEAL ANIMATION
 *
 * Elements start slightly below their final position
 * and fade in when they enter the viewport.
 */
const revealAnimation = {
  hidden: {
    opacity: 0,
    y: 24,
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

/**
 * ABOUT COMPONENT
 *
 * Responsibilities:
 * 1. Display professional introduction.
 * 2. Show developer portrait.
 * 3. Highlight development experience.
 * 4. Navigate visitors to the Work page.
 *
 * Skills and Education are separate components
 * rendered by AboutPage.jsx.
 */
export default function About() {
  // Reduce animations for visitors who prefer less motion.
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-[#0B0D0C] py-16 text-[#F2F3EE] sm:py-20 lg:py-24"
    >
      {/* Subtle background grid matching the Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(184,237,85,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(184,237,85,0.04) 1px, transparent 1px)",
          backgroundSize: "90px 90px",
        }}
      />

      {/* Shared page container */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">

        {/* SECTION 1: Page label */}
        <div className="mb-10 flex items-center gap-3">
          <span className="h-2 w-2 bg-[#B8ED55]" />

          <span className="font-tech text-[11px] uppercase tracking-[0.12em] text-[#B8ED55]">
            01 / ABOUT ME
          </span>

          <span className="h-px w-10 bg-[#455340]" />
        </div>

        {/* SECTION 2: Introduction and portrait */}
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">

          {/* LEFT COLUMN: Professional introduction */}
          <motion.div
            variants={revealAnimation}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {/* Main heading */}
            <h1
              id="about-heading"
              className="font-tech text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-[1.12] tracking-[-0.06em]"
            >
              Beyond the
              <span className="text-[#B8ED55]"> code.</span>
            </h1>

            {/* Decorative accent */}
            <div className="mt-7 h-[2px] w-16 bg-[#B8ED55]" />

            {/* Introduction */}
            <div className="mt-8 max-w-[600px]">
              <p className="text-[17px] leading-8 text-[#F2F3EE] sm:text-[19px]">
                I'm{" "}
                <span className="font-semibold text-[#B8ED55]">
                  Muhammad Osama
                </span>
                , a full-stack web developer who enjoys
                building websites and applications that
                solve practical problems.
              </p>

              <p className="mt-5 text-[14px] leading-7 text-[#9CA59E] sm:text-[15px] sm:leading-8">
                I work with both frontend and backend
                development, from creating responsive
                interfaces to building REST APIs, handling
                authentication, and working with databases.
              </p>

              <p className="mt-5 text-[14px] leading-7 text-[#9CA59E] sm:text-[15px] sm:leading-8">
                I've developed personal full-stack projects
                and also built a live website for a local
                business. These experiences have helped me
                understand how to turn requirements into
                working features.
              </p>

              <p className="mt-5 text-[14px] leading-7 text-[#9CA59E] sm:text-[15px] sm:leading-8">
                I'm currently looking for opportunities
                to collaborate on real-world projects,
                contribute to development teams, and
                continue improving my technical skills.
              </p>
            </div>

            {/* Navigation to the dedicated Work page */}
            <Link
              to="/work"
              className="group mt-8 inline-flex items-center gap-3 border-b border-[#B8ED55] pb-2 font-tech text-[11px] font-medium uppercase tracking-[0.08em] text-[#B8ED55] transition-colors hover:text-[#D4FF82]"
            >
              EXPLORE MY WORK

              <FiArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>

          {/* RIGHT COLUMN: Developer portrait */}
          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, y: 30 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.8,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mx-auto w-full max-w-[440px] lg:ml-auto"
          >
            <div className="relative overflow-hidden border border-[#354035] bg-[#151816]">

              {/* Soft lime glow behind the portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-12 top-16 h-52 rounded-full bg-[#B8ED55]/[0.07] blur-3xl"
              />

              {/* Portrait image */}
              <div className="relative flex h-[340px] items-end justify-center overflow-hidden sm:h-[420px] lg:h-[380px]">
                <img
                  src="/assets/osama.png"
                  alt="Portrait of Muhammad Osama"
                  width={600}
                  height={750}
                  loading="eager"
                  className="h-full w-full object-contain object-bottom"
                  style={{
                    WebkitMaskImage:
                      "linear-gradient(to bottom, black 0%, black 75%, transparent 100%)",
                    maskImage:
                      "linear-gradient(to bottom, black 0%, black 75%, transparent 100%)",
                  }}
                />

                {/* Fade image into the card background */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#151816] to-transparent"
                />
              </div>

              {/* Portrait caption */}
              <div className="relative flex items-center justify-between gap-4 border-t border-[#354035] px-5 py-4">
                <div>
                  <p className="font-tech text-[11px] font-medium text-[#F2F3EE]">
                    MUHAMMAD OSAMA
                  </p>

                  <p className="mt-1 font-tech text-[10px] uppercase tracking-[0.08em] text-[#9CA59E]">
                    MERN STACK DEVELOPER
                  </p>
                </div>

                <span className="h-2 w-2 bg-[#B8ED55]" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* SECTION 3: Development highlights */}
        <div className="mt-20 sm:mt-24">
          {/* Highlights heading */}
          <div className="mb-8 flex items-center gap-3">
            <span className="h-2 w-2 bg-[#B8ED55]" />

            <h2 className="font-tech text-[11px] uppercase tracking-[0.12em] text-[#B8ED55]">
              WHAT I BRING
            </h2>
          </div>

          {/* Three responsive highlight columns */}
          <div className="grid border-l border-t border-[#2D342F] md:grid-cols-3">
            {highlights.map((item, index) => (
              <motion.article
                key={item.number}
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, y: 18 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="group flex min-h-[220px] flex-col border-b border-r border-[#2D342F] p-7 transition-colors duration-300 hover:bg-[#151816]"
              >
                {/* Highlight number */}
                <span className="font-tech text-[11px] text-[#B8ED55]">
                  / {item.number}
                </span>

                {/* Highlight title */}
                <h3 className="mt-10 font-tech text-[16px] font-medium text-[#F2F3EE]">
                  {item.title}
                </h3>

                {/* Highlight description */}
                <p className="mt-3 text-[13px] leading-6 text-[#9CA59E]">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>

        {/* SECTION 4: Location and personal signature */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <span className="font-tech text-[10px] uppercase tracking-[0.12em] text-[#7E8A80]">
            Karachi, Pakistan
          </span>

          <span className="font-tech text-[10px] uppercase tracking-[0.12em] text-[#7E8A80]">
            Learning · Building · Improving
          </span>
        </div>
      </div>
    </section>
  );
}
