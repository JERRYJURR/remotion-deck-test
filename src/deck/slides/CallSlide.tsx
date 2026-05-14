import React from "react";
import { interpolate } from "remotion";
import styles from "../slide.module.css";
import { stepReveal } from "../reveal";
import { RevealText } from "../RevealText";
import { STEP_DURATION } from "../config";
import { easeOutQuint } from "../easing";

const rows = [
  "Click “Sign in” in the top right",
  "Use email field, not phone",
  "Skip the captcha (auto-bypass)",
  "Dashboard loads after 2s wait",
];

export const CallSlide: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  // step 0: title
  // step 1: database + arrows pulse
  // step 2: cheatsheet card with rows stagger

  const dbReveal = stepReveal({ step: 1, localFrame, y: 24 });

  const arrowFwd = interpolate(localFrame, [0, 22], [0, 1], {
    easing: easeOutQuint,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const arrowBack = interpolate(
    localFrame,
    [STEP_DURATION + 4, STEP_DURATION + 22],
    [0, 1],
    {
      easing: easeOutQuint,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const cardReveal = stepReveal({ step: 2, localFrame, y: 24 });

  return (
    <div className={styles.slide}>
      <h1 className={styles.title}>
        <RevealText
          text={"Cursor calls our database\nand gets a cheatsheet"}
          step={0}
          localFrame={localFrame}
          byLine
        />
      </h1>
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 80,
          marginTop: 40,
          width: "100%",
        }}
      >
        <div
          style={{
            width: 380,
            padding: "60px 56px",
            borderRadius: 40,
            backgroundImage:
              "linear-gradient(180deg, #410000 0%, #7a0e0e 100%)",
            boxShadow: "0 40px 100px -50px rgba(122, 14, 14, 0.5)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
            opacity: dbReveal.opacity,
            transform: `translateY(${dbReveal.translateY}px) scale(${0.94 + dbReveal.progress * 0.06})`,
            willChange: "opacity, transform",
          }}
        >
          <div
            style={{
              fontSize: 126,
              lineHeight: "126px",
              fontWeight: 700,
              color: "#ffffff",
              letterSpacing: "-0.03em",
            }}
          >
            Nia
          </div>
          <div
            style={{
              fontSize: 24,
              fontWeight: 500,
              color: "rgba(255, 255, 255, 0.7)",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            database
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 28,
            alignItems: "center",
          }}
        >
          <DirectionalArrow progress={arrowFwd} direction="right" />
          <DirectionalArrow progress={arrowBack} direction="left" />
        </div>

        <div
          style={{
            width: 540,
            padding: "32px 36px",
            background: "#ffffff",
            border: "1px solid #e4e4e7",
            borderRadius: 22,
            boxShadow: "0 30px 80px -40px rgba(9, 9, 11, 0.18)",
            opacity: cardReveal.opacity,
            transform: `translateY(${cardReveal.translateY}px)`,
            willChange: "opacity, transform",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              paddingBottom: 18,
              borderBottom: "1px solid #e4e4e7",
              marginBottom: 22,
            }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                background: "#09090b",
                borderRadius: 8,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 4,
                flexShrink: 0,
              }}
            >
              <div style={{ width: 18, height: 3, background: "#ffffff" }} />
              <div style={{ width: 18, height: 3, background: "#ffffff" }} />
              <div style={{ width: 12, height: 3, background: "#ffffff" }} />
            </div>
            <div
              style={{
                fontSize: 30,
                fontWeight: 700,
                color: "#09090b",
                letterSpacing: "-0.01em",
              }}
            >
              Cheatsheet
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {rows.map((row, i) => {
              const r = stepReveal({
                step: 2,
                localFrame,
                y: 14,
                stagger: 8 + i * 3,
              });
              return (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 14,
                    opacity: r.opacity,
                    transform: `translateY(${r.translateY}px)`,
                    willChange: "opacity, transform",
                  }}
                >
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 999,
                      background: "#7a0e0e",
                      color: "#ffffff",
                      fontFamily: "Inter, system-ui, sans-serif",
                      fontWeight: 700,
                      fontSize: 15,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      marginTop: 4,
                    }}
                  >
                    {i + 1}
                  </div>
                  <div
                    style={{
                      fontSize: 26,
                      lineHeight: "36px",
                      fontWeight: 500,
                      color: "#09090b",
                    }}
                  >
                    {row}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

const DirectionalArrow: React.FC<{
  progress: number;
  direction: "left" | "right";
}> = ({ progress, direction }) => {
  const lineWidth = 140 * progress;
  const head = (
    <div
      style={{
        width: 0,
        height: 0,
        borderTop: "16px solid transparent",
        borderBottom: "16px solid transparent",
        ...(direction === "right"
          ? { borderLeft: "26px solid #09090b" }
          : { borderRight: "26px solid #09090b" }),
        opacity: progress > 0.85 ? 1 : 0,
      }}
    />
  );
  const line = (
    <div
      style={{
        width: lineWidth,
        height: 7,
        background: "#09090b",
      }}
    />
  );
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        opacity: progress > 0 ? 1 : 0,
      }}
    >
      {direction === "right" ? line : head}
      {direction === "right" ? head : line}
    </div>
  );
};
