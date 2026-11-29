
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FiExternalLink, FiMonitor } from "react-icons/fi";

import myWorkData from "../../data/MyWorkData";

/**
 * PROJECT SLIDER CONFIGURATION
 *
 * MAX_FEATURED_PROJECTS:
 * Maximum number of projects shown in the Hero slider.
 *
 * SLIDE_INTERVAL:
 * Time between automatic slide changes.
 */
const MAX_FEATURED_PROJECTS = 4;
const SLIDE_INTERVAL = 5000;

/**
 * FEATURED PROJECTS
 *
 * Only the first 4 projects from MyWorkData.js
 * are displayed in the homepage slider.
 *
 * IMPORTANT:
 * This does not modify the original data.
 * All projects remain visible on the My Work page.
 */
const featuredProjects = myWorkData.slice(
  0,
  MAX_FEATURED_PROJECTS
);

/**
 * PROJECT IMAGE
 *
 * Displays the screenshot of the active project.
 *
 * If no image is provided or loading fails,
 * a fallback with the project name is displayed.
 */
function ProjectImage({ project }) {
  const [imageFailed, setImageFailed] = useState(false);

  /**
   * Reset image error state when the
   * active project's image changes.
   */
  useEffect(() => {
    setImageFailed(false);
  }, [project.image]);

  const hasImage =
    Boolean(project.image) && !imageFailed;

  return (
    <div className="relative flex h-[220px] shrink-0 items-center justify-center overflow-hidden bg-[#1B211C] sm:h-[300px] lg:h-[310px]">

      {/* PROJECT SCREENSHOT */}
      {hasImage ? (
        <img
          src={project.image}
          alt={`${project.title} website preview`}
          loading="lazy"
          onError={() => setImageFailed(true)}
          className="h-full w-full object-cover object-top"
        />
      ) : (

        /* IMAGE FALLBACK */
        <div className="flex flex-col items-center gap-4 px-6 text-center">
          <FiMonitor
            size={36}
            className="text-[#B8ED55]"
            aria-hidden="true"
          />

          <p className="font-tech text-[12px] text-[#F2F3EE]">
            {project.title}
          </p>

          <span className="font-tech text-[10px] uppercase tracking-[0.12em] text-[#9CA59E]">
            Project Preview
          </span>
        </div>
      )}

      {/* Bottom image gradient */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#151816] to-transparent" />
    </div>
  );
}

/**
 * PROJECT SLIDER
 *
 * Responsibilities:
 *
 * 1. Show a maximum of 4 featured projects.
 * 2. Automatically change slides every 5 seconds.
 * 3. Allow manual navigation with progress buttons.
 * 4. Pause autoplay on hover or keyboard focus.
 * 5. Keep the slider dimensions consistent.
 */
export default function ProjectSlider() {
  // ===========================================
  // SLIDER STATE
  // ===========================================

  /**
   * Index of the currently active project.
   *
   * Example:
   * 0 = First project
   * 1 = Second project
   */
  const [activeProjectIndex, setActiveProjectIndex] =
    useState(0);

  /**
   * Used to pause autoplay while a visitor
   * is interacting with the slider.
   */
  const [isPaused, setIsPaused] = useState(false);

  // ===========================================
  // FEATURED PROJECT DATA
  // ===========================================

  /**
   * All slider calculations now use
   * featuredProjects instead of myWorkData.
   *
   * This ensures the counter, slides and
   * progress indicators stay synchronized.
   */
  const totalProjects = featuredProjects.length;

  const activeProject =
    featuredProjects[activeProjectIndex];

  // ===========================================
  // MANUAL SLIDE NAVIGATION
  // ===========================================

  /**
   * Navigate to a specific featured project.
   *
   * Modulo keeps the index within the
   * available featured-project range.
   */
  const goToSlide = (index) => {
    if (totalProjects === 0) return;

    setActiveProjectIndex(
      (index + totalProjects) % totalProjects
    );
  };

  // ===========================================
  // AUTOMATIC SLIDER
  // ===========================================

  /**
   * Automatically advances to the next project
   * every 5 seconds.
   *
   * When the last project is reached,
   * the slider returns to the first project.
   *
   * Autoplay pauses when isPaused is true.
   */
  useEffect(() => {
    if (isPaused || totalProjects <= 1) return;

    const intervalId = window.setInterval(() => {
      setActiveProjectIndex((currentIndex) => {
        return (currentIndex + 1) % totalProjects;
      });
    }, SLIDE_INTERVAL);

    // Clean up interval on unmount or pause.
    return () => {
      window.clearInterval(intervalId);
    };
  }, [isPaused, totalProjects]);

  // Avoid rendering an empty slider.
  if (!activeProject) return null;

  return (
    <div
      aria-label="Featured project slider"
      aria-roledescription="carousel"

      // Pause while mouse is over the slider.
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}

      // Pause while keyboard focus is inside.
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsPaused(false);
        }
      }}

      /**
       * FIXED HEIGHT
       *
       * flex-col divides the slider into:
       * 1. Header
       * 2. Animated content
       * 3. Progress indicators
       *
       * overflow-hidden prevents content from
       * increasing the slider's outer height.
       */
      className="flex h-[490px] w-full flex-col overflow-hidden border border-[#354035] bg-[#151816] sm:h-[560px] lg:h-[570px]"
    >

      {/* ======================================
          SECTION 1 — SLIDER HEADER
      ====================================== */}

      <div className="flex shrink-0 items-center justify-between border-b border-[#2D342F] px-5 py-4">

        {/* Section label */}
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 bg-[#B8ED55]" />

          <span className="font-tech text-[10px] uppercase tracking-[0.12em] text-[#F2F3EE]">
            Featured Projects
          </span>
        </div>

        {/* Slide counter: 01 / 04 */}
        <span className="font-tech text-[10px] text-[#9CA59E]">
          {String(activeProjectIndex + 1).padStart(2, "0")}
          {" / "}
          {String(totalProjects).padStart(2, "0")}
        </span>
      </div>

      {/* ======================================
          SECTION 2 — ANIMATED PROJECT CONTENT
      ====================================== */}

      {/*
       * flex-1:
       * Uses the remaining space between
       * the header and progress indicators.
       *
       * min-h-0:
       * Allows the content container to shrink
       * inside the fixed-height slider.
       */}

      <div className="relative min-h-0 flex-1 overflow-hidden">

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeProject.slug}

            initial={{
              opacity: 0,
              x: 16,
            }}

            animate={{
              opacity: 1,
              x: 0,
            }}

            exit={{
              opacity: 0,
              x: -16,
            }}

            transition={{
              duration: 0.3,
              ease: "easeOut",
            }}

            className="absolute inset-0 flex flex-col"
          >

            {/* PROJECT IMAGE */}
            <ProjectImage project={activeProject} />

            {/* PROJECT INFORMATION */}
            <div className="flex min-h-0 flex-1 flex-col justify-between gap-4 overflow-hidden px-5 py-5">

              <div>
                {/* Project category */}
                <p className="mb-2 font-tech text-[10px] uppercase tracking-[0.1em] text-[#B8ED55]">
                  {activeProject.category}
                </p>

                {/* Project title */}
                <h2 className="font-tech text-[17px] font-semibold leading-snug text-[#F2F3EE]">
                  {activeProject.title}
                </h2>

                {/* Project status */}
                <p className="mt-2 font-tech text-[10px] uppercase tracking-[0.08em] text-[#9CA59E]">
                  {activeProject.status}
                </p>
              </div>

              {/* LIVE PROJECT LINK */}
              {activeProject.link ? (
                <a
                  href={activeProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-2 font-tech text-[11px] text-[#B8ED55] transition-colors hover:text-[#D4FF82]"
                >
                  VIEW LIVE PROJECT

                  <FiExternalLink
                    size={14}
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <span className="font-tech text-[10px] text-[#9CA59E]">
                  PROJECT IN DEVELOPMENT
                </span>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ======================================
          SECTION 3 — PROGRESS INDICATORS
      ====================================== */}

      {/*
       * Progress indicators now use featuredProjects.
       *
       * Result:
       * - Exactly 4 indicators
       * - Equal widths
       * - No extra rows
       * - No downward expansion
       */}

      <div className="shrink-0 border-t border-[#2D342F] px-5 py-4">

        <div className="grid grid-cols-4 gap-3">

          {featuredProjects.map((project, index) => {
            const isActive =
              activeProjectIndex === index;

            return (
              <button
                key={project.slug}
                type="button"

                // Navigate directly to this project.
                onClick={() => goToSlide(index)}

                aria-label={`Show project ${index + 1}: ${project.title}`}
                aria-current={isActive ? "true" : undefined}

                className="group flex min-h-6 w-full items-center"
              >
                <span
                  className={`block h-[3px] w-full transition-colors duration-300 ${
                    isActive
                      ? "bg-[#B8ED55]"
                      : "bg-[#354035] group-hover:bg-[#73816F]"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
