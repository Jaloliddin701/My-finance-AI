import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

const SMS_TEXT = "HUMO: Pokupka 45 000.00 UZS, SUPERMARKET, karta *4821, 12.12.26 14:32";

export const ChatScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const chars = Math.floor(
    interpolate(frame, [0.6 * fps, 2 * fps], [0, SMS_TEXT.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const typingVisible = frame > 2.3 * fps && frame < 3.1 * fps;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0B1220",
        padding: "160px 80px",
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
        <span style={{ color: "#38BDF8" }}>1.</span> SMS'ni botga yuboring
      </Interactive.Div>

      <div
        style={{
          height: 980,
          backgroundColor: "#0E1621",
          borderRadius: 48,
          padding: 44,
          display: "flex",
          flexDirection: "column",
          gap: 34,
          border: "2px solid #1E2C40",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24, paddingBottom: 26, borderBottom: "2px solid #1E2C40" }}>
          <div
            style={{
              width: 88,
              height: 88,
              borderRadius: 44,
              background: "linear-gradient(135deg, #38BDF8 0%, #22C55E 100%)",
            }}
          />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ color: "#F1F5F9", fontSize: 44, fontWeight: 700 }}>My Finance AI</span>
            <span style={{ color: "#38BDF8", fontSize: 32 }}>{typingVisible ? "yozmoqda..." : "bot"}</span>
          </div>
        </div>

        {/* User message */}
        <div
          style={{
            alignSelf: "flex-end",
            maxWidth: "85%",
            backgroundColor: "#2B5278",
            color: "#F1F5F9",
            borderRadius: "36px 36px 8px 36px",
            padding: "28px 34px",
            fontSize: 40,
            fontWeight: 500,
            lineHeight: 1.35,
            opacity: frame > 0.5 * fps ? 1 : 0,
          }}
        >
          {SMS_TEXT.slice(0, chars)}
        </div>

        {/* Typing indicator */}
        {typingVisible ? (
          <div
            style={{
              alignSelf: "flex-start",
              backgroundColor: "#182533",
              borderRadius: 36,
              padding: "28px 36px",
              display: "flex",
              gap: 14,
            }}
          >
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: 9,
                  backgroundColor: "#94A3B8",
                  opacity: 0.4 + 0.6 * Math.abs(Math.sin((frame - i * 4) / 5)),
                }}
              />
            ))}
          </div>
        ) : null}

        {/* Bot reply (matches the real bot's reply format) */}
        <div
          style={{
            alignSelf: "flex-start",
            maxWidth: "88%",
            backgroundColor: "#182533",
            color: "#F1F5F9",
            borderRadius: "36px 36px 36px 8px",
            padding: "30px 36px",
            fontSize: 40,
            lineHeight: 1.45,
            display: "flex",
            flexDirection: "column",
            gap: 6,
            opacity: interpolate(frame, [3.1 * fps, 3.4 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: interpolate(frame, [3.1 * fps, 3.6 * fps], ["0px 40px", "0px 0px"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          <span>✅ Обработано операций: <b>1</b></span>
          <span style={{ height: 10 }} />
          <span>🔴 Расход: <b>45 000 UZS</b></span>
          <span>📍 Supermarket (Продукты)</span>
          <span>🕒 2026-12-12 14:32</span>
        </div>
      </div>

      <Interactive.Div
        name="Chat caption"
        style={{
          color: "#94A3B8",
          fontSize: 48,
          fontWeight: 700,
          textAlign: "center",
          opacity: interpolate(frame, [3.8 * fps, 4.3 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        AI o'zi ajratadi: summa, kategoriya, sana
      </Interactive.Div>
    </AbsoluteFill>
  );
};
