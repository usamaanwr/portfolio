
import { Link, useParams } from "react-router-dom";

import {
  FiArrowLeft,
  FiArrowUpRight,
  FiGithub,
} from "react-icons/fi";

import myWorkData from "../../data/MyWorkData";
import MyWorkImage from "./MyWorkImage";

/**
 * MY WORK DETAILS
 *
 * ROUTE:
 * /work/:slug
 *
 * PURPOSE:
 * Displays a short, professional project case study.
 *
 * PAGE STRUCTURE:
 * 1. Project header
 * 2. The Story
 * 3. Main screenshot
 * 4. The Solution
 * 5. Technology stack
 * 6. Bottom navigation
 *
 * DATA SOURCE:
 * src/data/MyWorkData.js
 *
 * The same component works for every project.
 */
export default function MyWorkDetails() {
  // ==========================================
  // 1. GET THE PROJECT SLUG
  // ==========================================

  /**
   * Example:
   * /work/ms-crown-stitch
   *
   * slug = "ms-crown-stitch"
   */
  const { slug } = useParams();

  // ==========================================
  // 2. FIND THE MATCHING PROJECT
  // ==========================================

  const project = myWorkData.find(
    (item) => item.slug === slug
  );

  // ==========================================
  // 3. HANDLE INVALID PROJECT URL
  // ==========================================

  if (!project) {
    return (
      <section className="flex min-h-[60vh] flex-col items-center justify-center bg-[#0B0D0C] px-5 text-center text-[#F2F3EE]">

        <h1 className="font-tech text-3xl font-medium">
          Project not found.
        </h1>

        <p className="mt-4 text-sm text-[#9CA59E]">
          This project does not exist or its URL is incorrect.
        </p>

        <Link
          to="/work"
          className="mt-7 inline-flex items-center gap-2 font-tech text-xs text-[#B8ED55] hover:text-[#D4FF82]"
        >
          <FiArrowLeft size={16} />
          BACK TO MY WORK
        </Link>

      </section>
    );
  }

  // ==========================================
  // 4. PREPARE THE CASE STUDY DATA
  // ==========================================

  /**
   * Read the original project story and solution.
   *
   * Expected data structure:
   *
   * caseStudy: {
   *   story: "...",
   *   solution: "..."
   * }
   *
   * Using an empty object prevents errors
   * if caseStudy is temporarily missing.
   */
  const { story, solution } = project.caseStudy || {};

  // Technologies are stored separately.
  const technologies = project.tech || [];

  // Display a development note for unfinished work.
  const isDevelopment =
    project.status === "In Development";

  // ==========================================
  // 5. RENDER THE PROJECT DETAIL PAGE
  // ==========================================

  return (
    <article className="min-h-screen bg-[#0B0D0C] py-12 text-[#F2F3EE] sm:py-16">

      {/* MAIN RESPONSIVE CONTAINER */}
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">

        {/* ======================================
            BACK NAVIGATION
        ====================================== */}

        <Link
          to="/work"
          className="mb-9 inline-flex items-center gap-3 font-tech text-[11px] text-[#B8ED55] transition-colors duration-300 hover:text-[#D4FF82]"
        >
          <FiArrowLeft size={16} />

          BACK TO MY WORK
        </Link>

        {/* ======================================
            PROJECT HEADER
        ====================================== */}

        <header>

          {/* Category and status */}
          <div className="mb-5 flex flex-wrap items-center gap-3">

            <span className="font-tech text-[10px] uppercase tracking-[0.12em] text-[#B8ED55]">
              {project.category}
            </span>

            <span className="h-1 w-1 rounded-full bg-[#73816F]" />

            <span className="font-tech text-[10px] uppercase tracking-[0.1em] text-[#9CA59E]">
              {project.status}
            </span>

          </div>

          {/* Project title */}
          <h1 className="font-tech text-[clamp(2.1rem,5vw,4rem)] font-medium leading-[1.15] tracking-[-0.055em]">
            {project.title}
          </h1>

          {/* Short project introduction */}
          <p className="mt-5 w-full text-[14px] leading-8 text-[#9CA59E]">
            {project.description}
          </p>

          {/* LIVE PROJECT AND GITHUB BUTTONS */}
          <div className="mt-7 flex flex-wrap gap-3">

            {/* Live website */}
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 bg-[#B8ED55] px-5 py-3 font-tech text-[11px] font-semibold text-[#0B0D0C] transition-colors duration-300 hover:bg-[#D4FF82]"
              >
                VISIT LIVE PROJECT

                <FiArrowUpRight
                  size={16}
                  aria-hidden="true"
                />
              </a>
            )}

            {/* Source code */}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 border border-[#455340] px-5 py-3 font-tech text-[11px] text-[#F2F3EE] transition-colors duration-300 hover:border-[#B8ED55] hover:text-[#B8ED55]"
              >
                <FiGithub
                  size={16}
                  aria-hidden="true"
                />

                SOURCE CODE
              </a>
            )}

          </div>
        </header>

        {/* ======================================
            01 / THE STORY
        ====================================== */}

        {/*
         * IMPORTANT FIX:
         *
         * No md:grid-cols-2.
         * No max-w-xl or max-w-3xl.
         *
         * The paragraph uses the entire available
         * width of the max-w-7xl parent container.
         */}

        {story && (
          <section className="mt-11 w-full border-t border-[#2D342F] pt-9">

            <h2 className="font-tech text-[11px] uppercase tracking-[0.12em] text-[#B8ED55]">
              01 / THE STORY
            </h2>

            <p className="mt-5 w-full max-w-none text-justify text-[15px] leading-8 text-[#C8D0C4]">
              {story}
            </p>

          </section>
        )}

        {/* ======================================
            MAIN PROJECT IMAGE
        ====================================== */}

        {/*
         * Image appears AFTER Story and BEFORE Solution.
         *
         * The screenshot URL comes from:
         * MyWorkData.js -> project.image
         */}

        <figure className="mt-10">

          <div className="h-[230px] overflow-hidden border border-[#354035] sm:h-[380px] lg:h-[490px]">

            <MyWorkImage
              src={project.image}
              alt={`${project.title} project screenshot`}
            />

          </div>

          <figcaption className="mt-3 font-tech text-[10px] uppercase tracking-[0.1em] text-[#73816F]">
            {project.title} / PROJECT PREVIEW
          </figcaption>

        </figure>

        {/* ======================================
            02 / THE SOLUTION
        ====================================== */}

        {/*
         * IMPORTANT FIX:
         *
         * The solution now occupies full width.
         *
         * Removed:
         * - md:grid-cols-2
         * - max-w-xl
         * - max-w-3xl
         */}

        {solution && (
          <section className="mt-12 w-full border-t border-[#2D342F] pt-9">

            <h2 className="font-tech text-[11px] uppercase tracking-[0.12em] text-[#B8ED55]">
              02 / THE SOLUTION
            </h2>

            <p className="mt-5 w-full max-w-none text-justify text-[15px] leading-8 text-[#C8D0C4]">
              {solution}
            </p>

          </section>
        )}

        {/* ======================================
            03 / TECH STACK
        ====================================== */}

        <section className="mt-12 w-full border-t border-[#2D342F] pt-9">

          <h2 className="font-tech text-[11px] uppercase tracking-[0.12em] text-[#B8ED55]">
            03 / TECH STACK
          </h2>

          <div className="mt-5 flex flex-wrap gap-2">

            {technologies.map((tech) => (
              <span
                key={tech}
                className="border border-[#354035] bg-[#151816] px-3 py-2 font-tech text-[11px] text-[#C8D0C4] transition-colors duration-300 hover:border-[#B8ED55] hover:text-[#B8ED55]"
              >
                {tech}
              </span>
            ))}

          </div>
        </section>

        {/* ======================================
            IN DEVELOPMENT NOTICE
        ====================================== */}

        {/*
         * Only visible when the project is unfinished.
         */}

        {isDevelopment && (
          <p className="mt-8 w-full text-[12px] leading-7 text-[#9CA59E]">
            This project is currently in development.
            Some planned functionality may not yet be available.
          </p>
        )}

        {/* ======================================
            BOTTOM NAVIGATION
        ====================================== */}

        <nav
          aria-label="Project navigation"
          className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-[#2D342F] pt-7"
        >

          {/* Back to project gallery */}
          <Link
            to="/work"
            className="inline-flex items-center gap-2 font-tech text-[11px] text-[#B8ED55] transition-colors duration-300 hover:text-[#D4FF82]"
          >
            <FiArrowLeft
              size={15}
              aria-hidden="true"
            />

            ALL PROJECTS
          </Link>

          {/* Contact page */}
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 font-tech text-[11px] text-[#F2F3EE] transition-colors duration-300 hover:text-[#B8ED55]"
          >
            DISCUSS A PROJECT

            <FiArrowUpRight
              size={15}
              aria-hidden="true"
            />
          </Link>

        </nav>
      </div>
    </article>
  );
}
