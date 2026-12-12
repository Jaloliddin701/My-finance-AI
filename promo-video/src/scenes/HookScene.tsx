import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

const sms = [
  { bank: "HUMO", amount: "−45 000 UZS", place: "Supermarket" },
  { bank: "Uzcard", amount: "−18 500 UZS", place: "Taksi" },
  { bank: "Click", amount: "−120 000 UZS", place: "Kafe" },
  { bank: "Payme", amount: "−35 000 UZS", place: "Mobil aloqa" },
];

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0B1220",
        padding: "180px 90px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 60,
      }}
    >
      <Interactive.Div
        name="Hook title"
        style={{
          color: "#F1F5F9",
          fontSize: 104,
          fontWeight: 800,
          lineHeight: 1.1,
          opacity: interpolate(frame, [0, 0.5 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [0, 0.7 * fps], ["0px 60px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Pulingiz qayerga ketyapti?
      </Interactive.Div>

      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        {sms.map((s, i) => {
          const start = 0.6 * fps + i * 0.35 * fps;
          const p = interpolate(frame, [start, start + 0.5 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          });
          return (
            <div
              key={s.bank}
              style={{
                backgroundColor: "#151F33",
                borderRadius: 32,
                padding: "34px 40px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                opacity: p,
                translate: `${(1 - p) * 400}px 0px`,
                rotate: `${(1 - p) * 4 * (i % 2 ? 1 : -1)}deg`,
                borderLeft: "10px solid #F43F5E",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <span style={{ color: "#94A3B8", fontSize: 36, fontWeight: 700 }}>{s.bank}</span>
                <span style={{ color: "#F1F5F9", fontSize: 44, fontWeight: 500 }}>{s.place}</span>
              </div>
              <span style={{ color: "#F43F5E", fontSize: 52, fontWeight: 800 }}>{s.amount}</span>
            </div>
          );
        })}
      </div>

      <Interactive.Div
        name="Hook subtitle"
        style={{
          color: "#94A3B8",
          fontSize: 56,
          fontWeight: 700,
          opacity: interpolate(frame, [2.4 * fps, 2.9 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        SMS'lar ko'p, hisob-kitob yo'q.
      </Interactive.Div>
    </AbsoluteFill>
  );
};
