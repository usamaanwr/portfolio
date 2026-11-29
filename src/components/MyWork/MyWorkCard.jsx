
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaExternalLinkAlt,
} from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";

import MyWorkImage from "./MyWorkImage";

/**
 * MY WORK CARD
 *
 * Displays one project in a horizontal layout.
 *
 * Left: Project information
 * Right: Project screenshot
 *
 * Internal navigation:
 * /work/:slug
 */
export default function MyWorkCard({ project, index = 0 }) {
  const number = String(index + 1).padStart(2, "0");

  const isDevelopment =
    project.status === "In Development";

  const detailUrl = `/work/${project.slug}`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group border-b border-[#2D342F] py-10 lg:py-14"
    >
      {/* PROJECT METADATA */}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="font-tech text-[13px] text-[#B8ED55]">
            / {number}
          </span>

          <span className="h-px w-8 bg-[#2D342F]" />

          <span className="font-tech text-[10px] uppercase tracking-[0.12em] text-[#9CA59E]">
            {project.category}
          </span>
        </div>

        {/* Project development status */}
        <span
          className={`flex items-center gap-2 font-tech text-[10px] uppercase tracking-[0.1em] ${
            isDevelopment
              ? "text-[#B6BCA8]"
              : "text-[#B8ED55]"
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              isDevelopment
                ? "bg-[#B6BCA8]"
                : "bg-[#B8ED55]"
            }`}
          />

          {project.status}
        </span>
      </div>

      {/* MAIN HORIZONTAL ROW */}
      <div className="grid items-stretch gap-9 lg:grid-cols-[minmax(0,1fr)_0.8fr] lg:gap-16">

        {/* LEFT — PROJECT CONTENT */}
        <div className="flex min-w-0 flex-col justify-between">
          <div>

            {/* Clicking the heading opens the detail page */}
            <Link to={detailUrl} className="block">
              <h2 className="max-w-[650px] font-tech text-[clamp(1.6rem,3vw,2.9rem)] font-medium leading-[1.2] tracking-[-0.045em] text-[#F2F3EE] transition-colors duration-300 group-hover:text-[#B8ED55]">
                {project.title}
              </h2>
            </Link>

            {/* Short project summary */}
            <p className="mt-6 max-w-[590px] text-[14px] leading-7 text-[#9CA59E]">
              {project.description}
            </p>

            {/* Technology stack */}
            <div className="mt-7 flex flex-wrap gap-2">
              {(project.tech || []).map((tech) => (
                <span
                  key={tech}
                  className="border border-[#343D35] px-3 py-1.5 font-tech text-[10px] text-[#B8C2B5]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* PROJECT ACTIONS */}
          <div className="mt-9 flex flex-wrap items-center gap-3">

            {/* Internal project case study */}
            <Link
              to={detailUrl}
              className="inline-flex min-h-11 items-center gap-3 bg-[#B8ED55] px-5 py-3 font-tech text-[11px] font-semibold text-[#0B0D0C] transition-colors hover:bg-[#D4FF82]"
            >
              VIEW CASE STUDY
              <FiArrowUpRight size={15} />
            </Link>

            {/* Live website, if available */}
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-3 border border-[#414940] px-4 py-3 font-tech text-[11px] text-[#E4E9E0] transition-colors hover:border-[#B8ED55] hover:text-[#B8ED55]"
              >
                LIVE
                <FaExternalLinkAlt size={11} />
              </a>
            )}

            {/* GitHub repository, if available */}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Source code for ${project.title}`}
                className="inline-flex min-h-11 items-center justify-center border border-[#414940] px-4 text-[#E4E9E0] transition-colors hover:border-[#B8ED55] hover:text-[#B8ED55]"
              >
                <FaGithub size={17} />
              </a>
            )}
          </div>
        </div>

        {/* RIGHT — CLICKABLE PROJECT SCREENSHOT */}
        <Link
          to={detailUrl}
          aria-label={`View ${project.title} case study`}
          className="relative block h-[250px] overflow-hidden border border-[#2D342F] sm:h-[320px] lg:h-[360px]"
        >
          <MyWorkImage
            src={project.image}
            alt={`${project.title} screenshot`}
          />

          {/* Screenshot bottom overlay */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-[#0B0D0C]/95 via-[#0B0D0C]/50 to-transparent px-5 pb-5 pt-14">
            <span className="font-tech text-[10px] uppercase tracking-[0.1em] text-[#F2F3EE]">
              {project.category}
            </span>

            <span className="font-tech text-[10px] text-[#B8ED55]">
              VIEW DETAILS ↗
            </span>
          </div>
        </Link>
      </div>
    </motion.article>
  );
}
