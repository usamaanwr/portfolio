
import { useRef } from "react";
import { motion, useScroll, useSpring, useReducedMotion } from "motion/react";

/**
 * PROCESS DATA
 *
 * Each object represents one stage of a project.
 * Edit the title or description here without
 * changing the JSX layout.
 */
const processSteps = [
  {
    number: "01",
    title: "Discovery",
    description:
      "Understand your business, project goals, users, and the problem we need to solve.",
  },
  {
    number: "02",
    title: "Planning",
    description:
      "Define the project scope, key features, structure, and a clear development direction.",
  },
  {
    number: "03",
    title: "Development",
    description:
      "Build and test the application with attention to usability, functionality, and maintainable code.",
  },
  {
    number: "04",
    title: "Delivery",
    description:
      "Review the finished product, prepare it for launch, and explain how to manage or use it.",
  },
];

/**
 * WORK PROCESS
 *
 * A vertical animated timeline:
 * - The background line remains visible.
 * - The lime line fills as the user scrolls.
 * - Each step fades into view.
 */
export default function WorkProcess() {
  // Reference to the timeline container.
  const timelineRef = useRef(null);

  // Respect the visitor's reduced-motion setting.
  const shouldReduceMotion = useReducedMotion();

  /**
   * useScroll:
   * Measures how far the timeline has moved
   * through the viewport.
   *
   * scrollYProgress ranges from 0 to 1.
   */
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 55%"],
  });

  // Smooth the scroll-linked progress animation.
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section
      aria-labelledby="process-heading"
      className="bg-[#0B0D0C] py-20 text-[#F2F3EE] sm:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">

        {/* Section introduction */}
        <div className="mb-12 max-w-3xl">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-2 w-2 bg-[#B8ED55]" />

            <p className="font-tech text-[11px] uppercase tracking-[0.12em] text-[#B8ED55]">
              03 / HOW I WORK
            </p>
          </div>

          <h2
            id="process-heading"
            className="font-tech text-3xl font-semibold leading-[1.2] tracking-[-0.05em] sm:text-4xl lg:text-5xl"
          >
            A clear process.
            <span className="block text-[#B8ED55]">
              From idea to launch.
            </span>
          </h2>

          <p className="mt-5 max-w-xl text-[14px] leading-7 text-[#9CA59E]">
            Every project needs a practical plan. Here is how
            I approach development, from understanding the
            requirements to delivering a working solution.
          </p>
        </div>

        {/* Timeline container used to track scroll progress */}
        <div ref={timelineRef} className="relative">

          {/* Background timeline line */}
          <div className="absolute bottom-0 left-[18px] top-0 w-[2px] bg-[#2D342F] md:left-[31px]" />

          {/* Lime line grows as the visitor scrolls */}
          <motion.div
            aria-hidden="true"
            className="absolute left-[18px] top-0 w-[2px] origin-top bg-[#B8ED55] md:left-[31px]"
            style={{
              height: "100%",
              scaleY: shouldReduceMotion ? 1 : smoothProgress,
            }}
          />

          {/* Individual process steps */}
          <div className="space-y-12">
            {processSteps.map((step, index) => (
              <motion.article
                key={step.number}
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, y: 20 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{
                  once: true,
                  amount: 0.3,
                }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                }}
                className="relative grid grid-cols-[38px_1fr] gap-6 md:grid-cols-[64px_1fr] md:gap-10"
              >
                {/* Step number marker */}
                <div className="relative z-10 flex justify-center">
                  <div className="flex h-[38px] w-[38px] items-center justify-center border border-[#455340] bg-[#151816] font-tech text-[11px] text-[#B8ED55] md:h-[64px] md:w-[64px]">
                    {step.number}
                  </div>
                </div>

                {/* Step heading and description */}
                <div className="border-b border-[#2D342F] pb-10">
                  <h3 className="font-tech text-xl font-semibold text-[#F2F3EE] sm:text-2xl">
                    {step.title}
                  </h3>

                  <p className="mt-3 max-w-xl text-[14px] leading-7 text-[#9CA59E]">
                    {step.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
