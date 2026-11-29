
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";

import myWorkData, {
  workCategories,
} from "../../data/MyWorkData";

import MyWorkCard from "./MyWorkCard";

/**
 * MY WORK GALLERY
 *
 * Responsibilities:
 * 1. Read active category from the URL.
 * 2. Display clickable category buttons.
 * 3. Filter projects by their tags.
 * 4. Render MyWorkCard for each matching project.
 */
export default function MyWork() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Example URL: /work?category=fullstack
  const categoryFromUrl =
    searchParams.get("category") || "all";

  // Prevent unknown category values.
  const selectedCategory = workCategories.some(
    (category) => category.value === categoryFromUrl
  )
    ? categoryFromUrl
    : "all";

  /**
   * All Work displays every project.
   * Other categories match project.tags.
   */

/**
 * Each project belongs to one primary category.
 * "all" displays the entire portfolio.
 */
const filteredProjects =
  selectedCategory === "all"
    ? myWorkData
    : myWorkData.filter(
        (project) => project.type === selectedCategory
      );


  // Change category and keep the URL synchronized.
  const handleCategoryChange = (value) => {
    setSearchParams(
      value === "all" ? {} : { category: value }
    );
  };

  return (
    <section className="relative min-h-screen border-t border-[#2D342F] bg-[#0B0D0C] px-5 py-16 text-[#F2F3EE] sm:px-8 sm:py-20 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-7xl">

        {/* SECTION IDENTIFIER */}
        <div className="mb-12 flex items-center gap-3">
          <span className="font-tech text-xs text-[#B8ED55]">
            // 05
          </span>

          <span className="font-tech text-[11px] uppercase tracking-[0.15em] text-[#9CA59E]">
            SELECTED WORK
          </span>

          <span className="ml-3 h-px w-14 bg-[#2D342F]" />
        </div>

        {/* PAGE HEADING */}
        <header className="mb-14 grid gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-tech text-[clamp(2.3rem,4.5vw,4rem)] font-medium leading-[1.15] tracking-[-0.055em]"
          >
            My{" "}
            <span className="text-[#B8ED55]">
              Work.
            </span>
          </motion.h1>

          <p className="max-w-[520px] self-end text-[15px] leading-8 text-[#9CA59E]">
            A selection of websites and full-stack applications
            I've worked on, from business websites to
            authentication systems and data-driven tools.
          </p>
        </header>

        {/* CATEGORY FILTER BUTTONS */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-5">
          <div className="flex flex-wrap gap-2">
            {workCategories.map((category) => {
              const isActive =
                selectedCategory === category.value;

              return (
                <button
                  key={category.value}
                  type="button"
                  onClick={() =>
                    handleCategoryChange(category.value)
                  }
                  aria-pressed={isActive}
                  className={`border px-4 py-3 font-tech text-[11px] transition-colors duration-300 ${
                    isActive
                      ? "border-[#B8ED55] bg-[#B8ED55] text-[#0B0D0C]"
                      : "border-[#354035] bg-[#151816] text-[#9CA59E] hover:border-[#B8ED55] hover:text-[#B8ED55]"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          {/* Total matching projects */}
          <span className="font-tech text-[11px] text-[#9CA59E]">
            {String(filteredProjects.length).padStart(2, "0")} PROJECTS
          </span>
        </div>

        {/* PROJECT LIST */}
        <div className="border-t border-[#2D342F]">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project, index) => (
              <MyWorkCard
                key={project.slug}
                project={project}
                index={index}
              />
            ))
          ) : (
            <div className="py-16 text-center">
              <p className="text-[14px] text-[#9CA59E]">
                No projects found in this category.
              </p>
            </div>
          )}
        </div>

        {/* SECTION FOOTER */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-5">
          <span className="font-tech text-[10px] uppercase tracking-[0.12em] text-[#7E8A80]">
            {String(filteredProjects.length).padStart(2, "0")}
            {" "}PROJECTS / SELECTED WORK
          </span>

          <a
            href="https://github.com/usamaanwr"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 border-b border-[#B8ED55] pb-2 font-tech text-[11px] text-[#B8ED55] transition-colors hover:text-[#D4FF82]"
          >
            EXPLORE GITHUB ↗
          </a>
        </div>
      </div>
    </section>
  );
}
