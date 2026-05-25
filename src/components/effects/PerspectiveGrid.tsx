"use client";

interface PerspectiveGridProps {
  className?: string;
  fadeTop?: boolean;
  animated?: boolean;
}

export function PerspectiveGrid({ className = "", fadeTop = false, animated = true }: PerspectiveGridProps) {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`} aria-hidden="true">
      {/* Horizon glow */}
      <div className="absolute left-1/2 top-[25%] -translate-x-1/2 w-[700px] h-[250px] bg-celadon/[0.05] rounded-full blur-[140px] animate-glow-pulse" />

      {/* 3D perspective grid */}
      <div
        className="absolute inset-x-0 bottom-0 h-[75%]"
        style={{
          perspective: "800px",
          perspectiveOrigin: "50% 0%",
        }}
      >
        <div
          className={`absolute inset-0 ${animated ? "perspective-grid-animated" : ""}`}
          style={{
            transform: "rotateX(60deg)",
            transformOrigin: "top center",
            backgroundImage: `
              linear-gradient(rgba(174, 246, 199, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(174, 246, 199, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
            maskImage: "linear-gradient(to bottom, transparent 0%, black 15%, black 75%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 15%, black 75%, transparent 100%)",
          }}
        />
      </div>

      {/* Top fade */}
      {fadeTop && (
        <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-dark-bg to-transparent" />
      )}

      {/* Bottom fade */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-dark-bg to-transparent" />
    </div>
  );
}
