import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

const commands = [
  { cmd: "/stats", text: "Umumiy balans" },
  { cmd: "/month", text: "Shu oy hisoboti" },
  { cmd: "/last", text: "Oxirgi 10 operatsiya" },
  { cmd: "/undo", text: "Xatoni bekor qilish" },
];
const sources = ["HUMO", "Uzcard", "Click", "Payme", "TBC"];

export const FeaturesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0B1220",
        padding: "180px 80px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 50,
      }}
    >
      <Interactive.Div
        name="Step title"
        style={{
          color: "#F1F5F9",
          fontSize: 88,
          fontWeight: 800,
          lineHeight: 1.1,
          opacity: interpolate(frame, [0, 0.4 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <span style={{ color: "#38BDF8" }}>3.</span> Hammasi nazoratda
      </Interactive.Div>

      <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
        {commands.map((c, i) => {
          const start = 0.3 * fps + i * 0.2 * fps;
          const p = interpolate(frame, [start, start + 0.5 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          });
          return (
            <div
              key={c.cmd}
              style={{
                backgroundColor: "#151F33",
                borderRadius: 32,
                padding: "34px 40px",
                display: "flex",
                alignItems: "center",
                gap: 36,
                opacity: p,
                translate: `${(1 - p) * -300}px 0px`,
              }}
            >
              <span
                style={{
                  color: "#0B1220",
                  backgroundColor: "#38BDF8",
                  borderRadius: 18,
                  padding: "10px 22px",
                  fontSize: 44,
                  fontWeight: 800,
                  minWidth: 210,
                  textAlign: "center",
                }}
              >
                {c.cmd}
              </span>
              <span style={{ color: "#F1F5F9", fontSize: 48, fontWeight: 700 }}>{c.text}</span>
            </div>
          );
        })}
      </div>

      <Interactive.Div
        name="Sources label"
        style={{
          color: "#94A3B8",
          fontSize: 46,
          fontWeight: 700,
          marginTop: 30,
          opacity: interpolate(frame, [1.4 * fps, 1.8 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Barcha kartalar va ilovalar:
      </Interactive.Div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
        {sources.map((s, i) => {
          const start = 1.6 * fps + i * 0.12 * fps;
          const p = interpolate(frame, [start, start + 0.4 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 12 }),
          });
          return (
            <span
              key={s}
              style={{
                color: "#F1F5F9",
                border: "3px solid #38BDF8",
                borderRadius: 999,
                padding: "16px 34px",
                fontSize: 44,
                fontWeight: 700,
                scale: `${p}`,
              }}
            >
              {s}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
