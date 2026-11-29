
import { useState } from "react";
import { FiMonitor } from "react-icons/fi";

/**
 * MY WORK IMAGE
 *
 * Reusable screenshot component.
 *
 * Features:
 * - Displays a project screenshot.
 * - Handles missing or broken images.
 * - Shows a professional fallback.
 * - Can be used in project cards and detail pages.
 */
export default function MyWorkImage({
  src,
  alt = "Project screenshot",
  className = "",
}) {
  const [failedSrc, setFailedSrc] = useState(null);

  // Hide a broken image, but allow a different URL to load.
  const hasImage = Boolean(src?.trim()) && failedSrc !== src;

  return (
    <div
      className={`group/image relative h-full min-h-[250px] overflow-hidden bg-[#151816] ${className}`}
    >
      {hasImage ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onError={() => setFailedSrc(src)}
          className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover/image:scale-[1.04]"
        />
      ) : (
        <div className="relative flex h-full min-h-[250px] flex-col items-center justify-center gap-4 p-6">

          {/* Background grid decoration */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "linear-gradient(rgba(184,237,85,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(184,237,85,0.06) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />

          <FiMonitor
            size={35}
            className="relative text-[#B8ED55]"
            aria-hidden="true"
          />

          <span className="relative font-tech text-[11px] uppercase tracking-[0.12em] text-[#9CA59E]">
            Project Preview
          </span>

          <span className="relative font-tech text-[10px] text-[#73816F]">
            SCREENSHOT COMING SOON
          </span>
        </div>
      )}
    </div>
  );
}
