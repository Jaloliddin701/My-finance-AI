import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export const CtaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 55%, #12305A 0%, #0B1220 70%)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: 70,
        padding: "0px 90px",
      }}
    >
      <Interactive.Div
        name="CTA title"
        style={{
          color: "#F1F5F9",
          fontSize: 110,
          fontWeight: 800,
          lineHeight: 1.1,
          textAlign: "center",
          opacity: interpolate(frame, [0, 0.5 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [0, 0.7 * fps], ["0px 50px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Pulingizni AI hisoblasin
      </Interactive.Div>

      <Interactive.Div
        name="CTA button"
        style={{
          background: "linear-gradient(135deg, #38BDF8 0%, #22C55E 100%)",
          color: "#0B1220",
          fontSize: 60,
          fontWeight: 800,
          borderRadius: 999,
          padding: "40px 80px",
          boxShadow: "0 24px 80px rgba(34,197,94,0.4)",
          scale: interpolate(frame, [0.6 * fps, 1.2 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 12 }),
            output: "perceptual-scale",
          }),
        }}
      >
        Telegram'da boshlash
      </Interactive.Div>

      <Interactive.Div
        name="CTA footer"
        style={{
          color: "#94A3B8",
          fontSize: 50,
          fontWeight: 700,
          textAlign: "center",
          opacity: interpolate(frame, [1.3 * fps, 1.8 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        My Finance AI · Bepul
      </Interactive.Div>
    </AbsoluteFill>
  );
};
