import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { fmt } from "../theme";

const categories = [
  { name: "Продукты", value: 1250000, color: "#38BDF8" },
  { name: "Рестораны/Еда", value: 820000, color: "#A78BFA" },
  { name: "Такси", value: 540000, color: "#FBBF24" },
  { name: "Связь", value: 230000, color: "#22C55E" },
];
const MAX = 1250000;

export const StatsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const count = interpolate(frame, [0.4 * fps, 1.8 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0B1220",
        padding: "160px 80px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 56,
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
        <span style={{ color: "#38BDF8" }}>2.</span> Oylik hisobotni oling
      </Interactive.Div>

      <div style={{ display: "flex", gap: 30 }}>
        {[
          { label: "Daromad", value: 8500000, color: "#22C55E", sign: "+" },
          { label: "Xarajat", value: 2840000, color: "#F43F5E", sign: "−" },
        ].map((c) => (
          <div
            key={c.label}
            style={{
              flex: 1,
              backgroundColor: "#151F33",
              borderRadius: 36,
              padding: "36px 36px",
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            <span style={{ color: "#94A3B8", fontSize: 38, fontWeight: 700 }}>{c.label}</span>
            <span style={{ color: c.color, fontSize: 56, fontWeight: 800 }}>
              {c.sign}
              {fmt(c.value * count)}
            </span>
          </div>
        ))}
      </div>

      <div
        style={{
          backgroundColor: "#151F33",
          borderRadius: 36,
          padding: "36px 40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
        }}
      >
        <span style={{ color: "#94A3B8", fontSize: 44, fontWeight: 700 }}>Balans</span>
        <span style={{ color: "#F1F5F9", fontSize: 72, fontWeight: 800 }}>{fmt(5660000 * count)} UZS</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 34, marginTop: 10 }}>
        {categories.map((c, i) => {
          const start = 1.2 * fps + i * 0.2 * fps;
          const p = interpolate(frame, [start, start + 0.8 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          });
          return (
            <div key={c.name} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 42 }}>
                <span style={{ color: "#F1F5F9", fontWeight: 700 }}>{c.name}</span>
                <span style={{ color: "#94A3B8", fontWeight: 700 }}>{fmt(c.value * p)}</span>
              </div>
              <div style={{ height: 30, borderRadius: 15, backgroundColor: "#1E2C40" }}>
                <div
                  style={{
                    height: 30,
                    borderRadius: 15,
                    backgroundColor: c.color,
                    width: `${(c.value / MAX) * 100 * p}%`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
