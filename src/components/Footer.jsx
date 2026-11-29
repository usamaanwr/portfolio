
import { Link } from "react-router-dom";

import {
  FiGithub,
  FiLinkedin,
  FiTwitter,
  FiInstagram,
  FiArrowUpRight,
} from "react-icons/fi";

/**
 * SOCIAL LINKS
 *
 * All social profiles are stored here.
 *
 * To add or remove a social platform,
 * simply edit this array.
 */
const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/usamaanwr",
    icon: FiGithub,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/osamadev-builds/",
    icon: FiLinkedin,
  },
  {
    name: "X (Twitter)",
    href: "https://x.com/osamadev_builds",
    icon: FiTwitter,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/osamadev_builds/",
    icon: FiInstagram,
  },
];

/**
 * FOOTER COMPONENT
 *
 * Layout:
 * - Left column: Branding, description, email CTA
 * - Right column: Social media profiles
 * - Bottom: Copyright information
 *
 * Responsive behavior:
 * - Mobile: Single-column layout
 * - Desktop: Two equal-width columns
 */
export default function Footer() {
  // Automatically updates the copyright year.
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-[#2D342F] bg-[#0B0D0C] py-12 text-[#F2F3EE] sm:py-14 lg:py-16">

      {/* Shared container width matches the rest of the website */}
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">

        {/* MAIN FOOTER CONTENT */}
        <div className="grid grid-cols-1 gap-12 pb-12 md:grid-cols-2 md:gap-10">

          {/* LEFT COLUMN: Branding and contact */}
          <div className="flex flex-col items-start">
            <Link
              to="/"
              aria-label="Go to homepage"
              className="inline-flex items-center font-tech text-[clamp(2rem,4vw,3rem)] font-semibold tracking-[-0.07em] text-[#F2F3EE] transition-colors hover:text-white"
            >
              OSAMA
              <span className="text-[#B8ED55]">.</span>
            </Link>

            {/* Short professional description */}
            <p className="mt-3 max-w-sm text-[13px] leading-7 text-[#9CA59E]">
              Full-Stack Web Developer building responsive
              websites and practical web applications.
            </p>

            {/* Direct email link */}
            <a
              href="mailto:osamadev48@gmail.com"
              className="group mt-5 inline-flex items-center gap-2 border-b border-[#45513F] pb-2 font-tech text-[11px] text-[#B8ED55] transition-colors hover:border-[#B8ED55] hover:text-[#D4FF82]"
            >
              LET'S CONNECT

              <FiArrowUpRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>

          {/* RIGHT COLUMN: Social links */}
          <div className="flex flex-col items-start md:items-end">

            {/* Social section label */}
            <div className="mb-5 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 bg-[#B8ED55]"
              />

              <p className="font-tech text-[10px] uppercase tracking-[0.16em] text-[#9CA59E]">
                FIND ME ONLINE
              </p>
            </div>

            {/* Social icon buttons */}
            <div className="flex flex-wrap items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${social.name}`}
                    title={social.name}
                    className="group flex h-12 w-12 items-center justify-center border border-[#354035] bg-[#151816] text-[#AEBBAA] transition-all duration-300 hover:-translate-y-1 hover:border-[#B8ED55] hover:bg-[#B8ED55] hover:text-[#0B0D0C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8ED55]"
                  >
                    <Icon
                      size={19}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:scale-110"
                    />
                  </a>
                );
              })}
            </div>

            {/* Social platform names */}
            <p className="mt-4 font-tech text-[10px] text-[#718075] md:text-right">
              GITHUB / LINKEDIN / X / INSTAGRAM
            </p>
          </div>
        </div>

        {/* BOTTOM FOOTER: Copyright */}
        <div className="border-t border-[#2D342F] pt-6">
          <p className="font-tech text-[10px] uppercase tracking-[0.1em] text-[#849184]">
            © {currentYear} MUHAMMAD OSAMA. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
}
