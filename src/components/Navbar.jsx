
import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FiMenu, FiX, FiArrowUpRight } from "react-icons/fi";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "My Work", path: "/work" },
  { name: "Services", path: "/services" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();

  // Navbar background changes when user scrolls
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMenuOpen(false );
  }, [location.pathname]);

  // Escape key and desktop resize handling
  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-[100] w-full border-b border-[#2D342F] transition-colors duration-300 ${
        scrolled || menuOpen
          ? "bg-[#0B0D0C]/95 backdrop-blur-xl"
          : "bg-[#0B0D0C]"
      }`}
    >
      <div className="mx-auto flex h-[72px] w-full max-w-7xl items-center justify-between gap-5 px-5 sm:px-8 lg:h-[76px] lg:px-12">
        {/* Brand */}
        <NavLink
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex shrink-0 items-center font-tech text-[21px] font-semibold tracking-[-0.06em] text-[#F2F3EE]"
        >
          OSAMA
          <span className="text-[#B8ED55]">.</span>
        </NavLink>

        {/* Desktop navigation */}
        <nav
          aria-label="Desktop navigation"
          className="hidden items-center gap-5 lg:flex xl:gap-8"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                `group relative flex h-[76px] items-center font-tech text-[11px] transition-colors ${
                  isActive
                    ? "text-[#F2F3EE]"
                    : "text-[#9CA59E] hover:text-white"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.name}

                  <span
                    className={`absolute bottom-0 left-0 h-[2px] bg-[#B8ED55] transition-all duration-300 ${
                      isActive
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Desktop CTA */}
        <NavLink
          to="/contact"
          className="hidden shrink-0 items-center gap-3 bg-[#B8ED55] px-5 py-3 font-tech text-[11px] font-semibold text-[#0B0D0C] transition-colors hover:bg-[#D4FF82] lg:inline-flex"
        >
          LET'S TALK
          <FiArrowUpRight size={16} />
        </NavLink>

        {/* Mobile controls */}
        <div className="flex items-center gap-3 lg:hidden">
          <NavLink
            to="/contact"
            onClick={() => setMenuOpen(false)}
            className="inline-flex min-h-10 items-center gap-2 bg-[#B8ED55] px-3 py-2 font-tech text-[10px] font-semibold text-[#0B0D0C] transition-colors hover:bg-[#D4FF82] sm:px-4"
          >
            LET'S TALK
            <FiArrowUpRight size={14} />
          </NavLink>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className={`flex h-10 w-10 cursor-pointer items-center justify-center border transition-colors ${
              menuOpen
                ? "border-[#B8ED55] bg-[#B8ED55] text-[#0B0D0C]"
                : "border-[#394339] bg-[#151816] text-[#F2F3EE] hover:border-[#B8ED55]"
            }`}
          >
            {menuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-[#2D342F] bg-[#0B0D0C] lg:hidden"
          >
            <div className="mx-auto max-w-7xl px-5 py-3 sm:px-8">
              {navLinks.map((link, index) => {
                const isActive =
                  link.path === "/"
                    ? location.pathname === "/"
                    : location.pathname === link.path ||
                      location.pathname.startsWith(`${link.path}/`);

                return (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    onClick={() => setMenuOpen(false)}
                    className={`flex min-h-[54px] items-center justify-between gap-4 border-b border-[#2D342F] py-3 font-tech text-[13px] transition-colors ${
                      isActive
                        ? "text-[#B8ED55]"
                        : "text-[#C5CEC1] hover:text-[#B8ED55]"
                    }`}
                  >
                    <span className="flex items-center gap-4">
                      <span className="text-[10px] text-[#73816F]">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      {link.name}
                    </span>

                    <FiArrowUpRight
                      size={15}
                      className={
                        isActive
                          ? "text-[#B8ED55]"
                          : "text-[#73816F]"
                      }
                    />
                  </NavLink>
                );
              })}

              <p className="py-5 font-tech text-[10px] uppercase tracking-[0.13em] text-[#718075]">
                MUHAMMAD OSAMA / PORTFOLIO
              </p>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
