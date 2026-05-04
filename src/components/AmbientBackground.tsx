export function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
      {/* Top radial glow */}
      <div className="absolute inset-x-0 top-0 h-[80vh] bg-radial-glow" />

      {/* Floating nebula orb */}
      <div
        className="absolute -left-40 top-20 h-[500px] w-[500px] rounded-full opacity-50 blur-[120px] animate-float-slow"
        style={{ background: "oklch(0.55 0.22 280 / 0.55)" }}
        aria-hidden
      />

      {/* Floating stellar orb */}
      <div
        className="absolute -right-40 top-1/3 h-[600px] w-[600px] rounded-full opacity-40 blur-[140px] animate-float-slow-alt"
        style={{ background: "oklch(0.7 0.16 180 / 0.5)" }}
        aria-hidden
      />

      {/* Bottom aurora */}
      <div
        className="absolute -bottom-40 left-1/4 h-[500px] w-[700px] rounded-full opacity-30 blur-[150px] animate-pulse-glow"
        style={{ background: "oklch(0.65 0.18 320 / 0.45)" }}
        aria-hidden
      />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(oklch(1 0 0) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
        aria-hidden
      />
    </div>
  );
}
