import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export const BrandScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 40%, #12305A 0%, #0B1220 65%)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: 56,
      }}
    >
      <Interactive.Div
        name="Logo"
        style={{
          width: 300,
          height: 300,
          borderRadius: 84,
          background: "linear-gradient(135deg, #38BDF8 0%, #22C55E 100%)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          boxShadow: "0 30px 90px rgba(56,189,248,0.45)",
          scale: interpolate(frame, [0, 0.8 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 12 }),
            output: "perceptual-scale",
          }),
        }}
      >
        <svg width="180" height="180" viewBox="0 0 24 24" fill="none">
          <rect x="3" y="13" width="4" height="8" rx="1" fill="#0B1220" />
          <rect x="10" y="8" width="4" height="13" rx="1" fill="#0B1220" />
          <rect x="17" y="3" width="4" height="18" rx="1" fill="#0B1220" />
        </svg>
      </Interactive.Div>

      <Interactive.Div
        name="Brand name"
        style={{
          color: "#F1F5F9",
          fontSize: 120,
          fontWeight: 800,
          opacity: interpolate(frame, [0.5 * fps, 1 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [0.5 * fps, 1.1 * fps], ["0px 40px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        My Finance AI
      </Interactive.Div>

      <Interactive.Div
        name="Brand tagline"
        style={{
          color: "#38BDF8",
          fontSize: 54,
          fontWeight: 700,
          textAlign: "center",
          opacity: interpolate(frame, [1.1 * fps, 1.6 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Telegramdagi shaxsiy moliyachingiz
      </Interactive.Div>
    </AbsoluteFill>
  );
};
