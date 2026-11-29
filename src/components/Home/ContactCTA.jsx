
import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";

/**
 * CONTACT CTA
 *
 * Purpose:
 * Give visitors a clear next step after exploring
 * the Home page.
 *
 * The button navigates to the dedicated Contact page.
 * This component does not contain the contact form.
 */

// Entrance animation for the section content.
const contentVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function ContactCTA() {
  // Respect visitors who prefer reduced animations.
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="contact-cta-heading"
      className="bg-[#0B0D0C] py-20 text-[#F2F3EE] sm:py-24"
    >
      {/* Same container width used across the Home page */}
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.25,
          }}
          variants={contentVariants}
          className="relative overflow-hidden border border-[#2D342F] bg-[#151816] px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20"
        >
          {/* Decorative lime accent at the top */}
          <div
            aria-hidden="true"
            className="absolute left-0 top-0 h-[3px] w-24 bg-[#B8ED55]"
          />

          {/* Soft background glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#B8ED55]/[0.05] blur-3xl"
          />

          {/* Section label */}
          <div className="relative mb-7 flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-2 w-2 bg-[#B8ED55]"
            />

            <p className="font-tech text-[11px] uppercase tracking-[0.12em] text-[#B8ED55]">
              04 / START A CONVERSATION
            </p>
          </div>

          {/* Main heading */}
          <h2
            id="contact-cta-heading"
            className="relative max-w-4xl font-tech text-[clamp(2rem,5vw,4.5rem)] font-semibold leading-[1.12] tracking-[-0.06em]"
          >
            Have a project
            <span className="text-[#B8ED55]"> in mind?</span>
          </h2>

          {/* Supporting description */}
          <p className="relative mt-6 max-w-2xl text-[14px] leading-7 text-[#9CA59E] sm:text-[15px]">
            Whether you're planning a new website or need
            a custom application, let's discuss what
            you're trying to build and how I can help.
          </p>

          {/* Contact button and supporting label */}
          <div className="relative mt-10 flex flex-wrap items-center justify-between gap-6">
            <Link
              to="/contact"
              className="group inline-flex min-h-[52px] items-center justify-center gap-4 bg-[#B8ED55] px-6 py-3 font-tech text-[11px] font-semibold text-[#0B0D0C] transition-colors duration-300 hover:bg-[#D4FF82]"
            >
              LET'S TALK

              <FiArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>

            <p className="font-tech text-[10px] uppercase tracking-[0.1em] text-[#718075]">
              OPEN TO PROJECT INQUIRIES
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
