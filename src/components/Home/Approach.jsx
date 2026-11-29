
import { motion, useReducedMotion } from "motion/react";

import {
  FiTarget,
  FiLayout,
  FiCode,
  FiGitBranch,
} from "react-icons/fi";

/**
 * APPROACH DATA
 *
 * All card content is stored in this array.
 *
 * To edit a card:
 * - number: Display order
 * - title: Card heading
 * - description: Supporting information
 * - icon: Icon component from react-icons
 */
const principles = [
  {
    number: "01",
    title: "Understand First",
    description:
      "Start with the business problem, the people using the product, and what the solution needs to achieve.",
    icon: FiTarget,
  },
  {
    number: "02",
    title: "Design for Clarity",
    description:
      "Create responsive, straightforward interfaces that help users complete tasks without unnecessary complexity.",
    icon: FiLayout,
  },
  {
    number: "03",
    title: "Build with Structure",
    description:
      "Keep frontend and backend logic organized so the application is easier to understand, maintain, and improve.",
    icon: FiCode,
  },
  {
    number: "04",
    title: "Think Beyond Launch",
    description:
      "Consider future changes from the beginning, so new features and improvements can be introduced more easily.",
    icon: FiGitBranch,
  },
];

/**
 * HEADING ANIMATION
 *
 * Hidden: Heading starts slightly lower and invisible.
 * Visible: Heading moves to its original position.
 */
const headingVariants = {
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
 * GRID ANIMATION
 *
 * The parent controls when child cards become visible.
 *
 * staggerChildren:
 * Waits 0.12 seconds between starting each card.
 */
const gridVariants = {
  hidden: {},

  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

/**
 * CARD ANIMATION
 *
 * Hidden: Card begins 24px below its final position.
 * Visible: Card fades in and moves upward.
 */
const cardVariants = {
  hidden: {
    opacity: 0,
    y: 24,
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

/**
 * APPROACH COMPONENT
 *
 * Displays four development principles.
 *
 * Features:
 * 1. Heading reveal on scroll.
 * 2. Staggered card entrance.
 * 3. Subtle card lift on hover.
 * 4. Icon rotation and scale.
 * 5. Animated lime underline.
 */
export default function Approach() {
  /**
   * Accessibility:
   *
   * Returns true when a visitor requests reduced
   * animations in their operating system settings.
   */
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="approach-heading"
      className="bg-[#0B0D0C] py-20 text-[#F2F3EE] sm:py-24"
    >
      {/* Main container matches Hero and other sections */}
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">

        {/* SECTION 1: Heading and introduction */}
        <motion.div
          variants={headingVariants}
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.3,
          }}
          className="mb-12 max-w-3xl"
        >
          {/* Section number and label */}
          <div className="mb-5 flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-2 w-2 bg-[#B8ED55]"
            />

            <p className="font-tech text-[11px] uppercase tracking-[0.12em] text-[#B8ED55]">
              02 / THE APPROACH
            </p>
          </div>

          {/* Main heading */}
          <h2
            id="approach-heading"
            className="font-tech text-3xl font-semibold leading-[1.2] tracking-[-0.05em] sm:text-4xl lg:text-5xl"
          >
            Thoughtful development.
            <span className="block text-[#B8ED55]">
              Practical results.
            </span>
          </h2>

          {/* Supporting description */}
          <p className="mt-5 max-w-xl text-[14px] leading-7 text-[#9CA59E]">
            Good software starts with understanding the
            problem, not just writing code. These principles
            guide how I approach each project.
          </p>
        </motion.div>

        {/* SECTION 2: Animated card grid */}
        <motion.div
          variants={gridVariants}
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
          className="grid gap-4 md:grid-cols-2"
        >
          {principles.map((principle) => {
            // Read the icon component stored in each object.
            const Icon = principle.icon;

            return (
              <motion.article
                key={principle.number}
                variants={cardVariants}

                // Disable movement for reduced-motion users.
                whileHover={
                  shouldReduceMotion ? undefined : { y: -4 }
                }

                className="group relative flex min-h-[230px] flex-col justify-between overflow-hidden border border-[#2D342F] bg-[#151816] p-6 transition-colors duration-300 hover:border-[#455340] sm:p-8"
              >
                {/* Card header: icon and number */}
                <div className="flex items-start justify-between gap-4">
                  <div
                    className={`flex h-11 w-11 items-center justify-center border border-[#354035] text-[#B8ED55] transition-all duration-300 group-hover:border-[#B8ED55] ${
                      shouldReduceMotion
                        ? ""
                        : "group-hover:rotate-3 group-hover:scale-110"
                    }`}
                  >
                    <Icon size={21} aria-hidden="true" />
                  </div>

                  <span className="font-tech text-[11px] text-[#718075]">
                    {principle.number}
                  </span>
                </div>

                {/* Card title and description */}
                <div className="mt-8">
                  <h3 className="font-tech text-[18px] font-semibold tracking-[-0.03em] text-[#F2F3EE]">
                    {principle.title}
                  </h3>

                  <p className="mt-3 max-w-md text-[13px] leading-7 text-[#9CA59E]">
                    {principle.description}
                  </p>
                </div>

                {/* Bottom lime line expands on hover */}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 h-[2px] w-0 bg-[#B8ED55] group-hover:w-full ${
                    shouldReduceMotion
                      ? ""
                      : "transition-all duration-500"
                  }`}
                />
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
