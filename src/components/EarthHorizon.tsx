"use client";

/**
 * Static high-definition Earth curvature.
 * The image is a proper limb of the planet; we scale it so the arc
 * runs from the left edge to the right edge of the viewport.
 */
export function EarthHorizon() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 bottom-0 z-0 overflow-hidden"
      style={{ height: "clamp(120px, 32vh, 400px)" }}
    >
      <img
        src="/earth-horizon.jpg"
        alt=""
        draggable={false}
        className="absolute bottom-0 left-1/2 h-[118%] w-[135%] max-w-none -translate-x-1/2 select-none object-cover object-bottom sm:h-[112%] sm:w-[125%] md:h-[108%] md:w-[118%] lg:w-[112%]"
      />

      {/* Soft top fade into the black background */}
      <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#020308] to-transparent sm:h-20 md:h-24" />
    </div>
  );
}
