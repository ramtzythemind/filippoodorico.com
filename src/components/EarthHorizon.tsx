"use client";

/**
 * Static high-definition Earth arc that spans the full viewport width
 * from the left edge to the right edge at the bottom of the page.
 */
export function EarthHorizon() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 bottom-0 z-0 overflow-hidden"
      style={{ height: "clamp(160px, 38vh, 480px)" }}
    >
      <div className="absolute inset-0 flex items-end justify-center">
        <img
          src="/earth.jpg"
          alt=""
          draggable={false}
          className="h-[180%] w-[180%] max-w-none select-none object-cover sm:h-[160%] sm:w-[160%] md:h-[150%] md:w-[140%]"
          style={{
            clipPath: "ellipse(55% 85% at 50% 100%)",
            transform: "translateY(12%)",
          }}
        />
      </div>

      {/* Soft gradient so the top of the arc fades cleanly into space */}
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#020308] via-[#020308]/70 to-transparent" />
    </div>
  );
}
