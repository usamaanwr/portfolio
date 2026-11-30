
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import {
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiPrisma,
  SiTailwindcss,
  SiHtml5,
  SiGit,
  SiGithub,
  SiPostman,
} from "react-icons/si";

/**
 * SKILLS DATA
 *
 * Skills are grouped into three categories.
 * Each skill has a name, icon and brand color.
 */
const skillCategories = [
  {
    number: "01",
    title: "Frontend Development",
    description: "Interfaces, components and responsive layouts.",
    skills: [
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "React.js", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "var(--text-primary)" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
    ],
  },
  {
    number: "02",
    title: "Backend & Databases",
    description: "APIs, authentication and data management.",
    skills: [
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express.js", icon: SiExpress, color: "var(--text-primary)" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#78A7D4" },
      { name: "Prisma ORM", icon: SiPrisma, color: "#B7C5CF" },
    ],
  },
  {
    number: "03",
    title: "Development Tools",
    description: "Version control, testing and development.",
    skills: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "var(--text-primary)" },
      { name: "Postman", icon: SiPostman, color: "#FF6C37" },
    ],
  },
];

/**
 * SKILLS COMPONENT
 *
 * Uses the exact same outer content width as:
 * Navbar, Hero, Approach, WorkProcess and Footer.
 *
 * Colors come from App.css variables.
 */
export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden border-t border-[var(--border-primary)] bg-[var(--bg-primary)] py-20 text-[var(--text-primary)] lg:py-28"
    >
      {/* SHARED CONTENT CONTAINER */}
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">

        {/* SECTION LABEL */}
        <div className="mb-12 flex items-center gap-3">
          <span className="font-tech text-xs text-[var(--accent-primary)]">
            // 04
          </span>

          <span className="font-tech text-[11px] uppercase tracking-[0.15em] text-[var(--text-secondary)]">
            TECHNICAL EXPERTISE
          </span>

          <span className="ml-3 h-px w-14 bg-[var(--border-primary)]" />
        </div>

        {/* SECTION HEADING */}
        <div className="mb-14 grid gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-tech text-[clamp(2.2rem,4vw,3.7rem)] font-medium leading-[1.15] tracking-[-0.055em]"
          >
            Tools of
            <br />
            <span className="text-[var(--accent-primary)]">
              my trade.
            </span>
          </motion.h2>

          <p className="max-w-[520px] self-end text-[15px] leading-8 text-[var(--text-secondary)]">
            Technologies and tools I use to develop responsive
            interfaces, backend APIs, and database-driven
            applications.
          </p>
        </div>

        {/* SKILL CATEGORIES */}
        <div className="border-t border-[var(--border-primary)]">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: categoryIndex * 0.08,
              }}
              className="grid gap-7 border-b border-[var(--border-primary)] py-9 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16"
            >

              {/* CATEGORY INFORMATION */}
              <div>
                <div className="mb-4 flex items-center gap-3">
                  <span className="font-tech text-[12px] text-[var(--accent-primary)]">
                    / {category.number}
                  </span>

                  <span className="h-px w-9 bg-[var(--border-primary)]" />
                </div>

                <h3 className="font-tech text-[19px] font-medium tracking-[-0.035em] text-[var(--text-primary)]">
                  {category.title}
                </h3>

                <p className="mt-3 max-w-xs text-[13px] leading-6 text-[var(--text-secondary)]">
                  {category.description}
                </p>
              </div>

              {/* TECHNOLOGY GRID */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {category.skills.map((skill) => {
                  const Icon = skill.icon;

                  return (
                    <div
                      key={skill.name}
                      className="group flex min-h-[94px] flex-col items-start justify-center gap-3 border border-[var(--border-primary)] bg-[var(--bg-surface)] px-4 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-primary)]"
                    >
                      <Icon
                        size={23}
                        style={{ color: skill.color }}
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:scale-110"
                      />

                      <span className="text-[12px] font-medium text-[var(--text-primary)]">
                        {skill.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* BOTTOM STATEMENT */}
        <div className="mt-9 flex flex-wrap items-center justify-between gap-5">
          <p className="max-w-[620px] text-[13px] leading-7 text-[var(--text-secondary)]">
            I work across frontend and backend development,
            connecting interfaces, APIs, authentication,
            and databases to build complete web applications.
          </p>

          <Link
            to="/work"
            className="group inline-flex items-center gap-2 font-tech text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--accent-primary)] transition-opacity hover:opacity-75"
          >
            VIEW MY PROJECTS

            <span
              aria-hidden="true"
              className="text-base transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            >
              ↗
            </span>
          </Link>
        </div>

      </div>
    </section>
  );
}
