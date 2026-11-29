
import React from "react";
import { motion } from "framer-motion";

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

const skillCategories = [
  {
    number: "01",
    title: "Frontend Development",
    description: "Interfaces, components and responsive layouts.",
    skills: [
      {
        name: "JavaScript",
        icon: SiJavascript,
        color: "#F7DF1E",
      },
      {
        name: "TypeScript",
        icon: SiTypescript,
        color: "#3178C6",
      },
      {
        name: "React.js",
        icon: SiReact,
        color: "#61DAFB",
      },
      {
        name: "Next.js",
        icon: SiNextdotjs,
        color: "#F2F3EE",
      },
      {
        name: "Tailwind CSS",
        icon: SiTailwindcss,
        color: "#06B6D4",
      },
      {
        name: "HTML5",
        icon: SiHtml5,
        color: "#E34F26",
      },
    ],
  },
  {
    number: "02",
    title: "Backend & Databases",
    description: "APIs, authentication and data management.",
    skills: [
      {
        name: "Node.js",
        icon: SiNodedotjs,
        color: "#5FA04E",
      },
      {
        name: "Express.js",
        icon: SiExpress,
        color: "#F2F3EE",
      },
      {
        name: "MongoDB",
        icon: SiMongodb,
        color: "#47A248",
      },
      {
        name: "PostgreSQL",
        icon: SiPostgresql,
        color: "#78A7D4",
      },
      {
        name: "Prisma ORM",
        icon: SiPrisma,
        color: "#B7C5CF",
      },
    ],
  },
  {
    number: "03",
    title: "Development Tools",
    description: "Version control, testing and development.",
    skills: [
      {
        name: "Git",
        icon: SiGit,
        color: "#F05032",
      },
      {
        name: "GitHub",
        icon: SiGithub,
        color: "#F2F3EE",
      },
      {
        name: "Postman",
        icon: SiPostman,
        color: "#FF6C37",
      },
    ],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative overflow-hidden border-t border-[#2D342F] bg-[#0B0D0C] px-6 py-20 text-[#F2F3EE] sm:px-10 lg:px-16 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section label */}
        <div className="mb-12 flex items-center gap-3">
          <span className="font-tech text-xs text-[#B8ED55]">
            // 04
          </span>

          <span className="font-tech text-[11px] uppercase tracking-[0.15em] text-[#9CA59E]">
            TECHNICAL EXPERTISE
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
            Tools of
            <br />
            <span className="text-[#B8ED55]">
              my trade.
            </span>
          </motion.h2>

          <p className="max-w-[520px] self-end text-[15px] leading-8 text-[#9CA59E]">
            Technologies and tools I use to develop responsive
            interfaces, backend APIs, and database-driven
            applications.
          </p>
        </div>

        {/* Skill categories */}
        <div className="border-t border-[#2D342F]">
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
              className="grid gap-7 border-b border-[#2D342F] py-9 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16"
            >
              {/* Category information */}
              <div>
                <div className="mb-4 flex items-center gap-3">
                  <span className="font-tech text-[12px] text-[#B8ED55]">
                    / {category.number}
                  </span>

                  <span className="h-px w-9 bg-[#2D342F]" />
                </div>

                <h3 className="font-tech text-[19px] font-medium tracking-[-0.035em] text-[#F2F3EE]">
                  {category.title}
                </h3>

                <p className="mt-3 max-w-xs text-[13px] leading-6 text-[#9CA59E]">
                  {category.description}
                </p>
              </div>

              {/* Technology grid */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {category.skills.map((skill) => {
                  const Icon = skill.icon;

                  return (
                    <div
                      key={skill.name}
                      className="group flex min-h-[94px] flex-col items-start justify-center gap-3 border border-[#2D342F] bg-[#151816]/50 px-4 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B8ED55]/60 hover:bg-[#1C211B]"
                    >
                      <Icon
                        size={23}
                        style={{ color: skill.color }}
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:scale-110"
                      />

                      <span className="text-[12px] font-medium text-[#D8DDD5] transition-colors group-hover:text-[#F2F3EE]">
                        {skill.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom statement */}
        <div className="mt-9 flex flex-wrap items-center justify-between gap-5">
          <p className="max-w-[620px] text-[13px] leading-7 text-[#9CA59E]">
            I work across frontend and backend development,
            connecting interfaces, APIs, authentication,
            and databases to build complete web applications.
          </p>

          <a
            href="#projects"
            className="group inline-flex items-center gap-2 font-tech text-[11px] font-medium uppercase tracking-[0.08em] text-[#B8ED55] transition-colors hover:text-[#D4FF82]"
          >
            VIEW MY PROJECTS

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

export default Skills;
