import React from "react";
import { interpolate } from "remotion";
import styles from "../slide.module.css";
import { stepReveal } from "../reveal";
import { RevealText } from "../RevealText";
import { STEP_DURATION } from "../config";
import { easeOutQuint } from "../easing";

export const IntroSlide: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const intro = stepReveal({ step: 0, localFrame, y: 12 });
  const word = stepReveal({ step: 1, localFrame, y: 30 });
  const sub = stepReveal({ step: 2, localFrame, y: 16 });

  // Almanac wordmark: light scale-in on top of the step-1 reveal
  const wordScale = interpolate(
    localFrame,
    [0, STEP_DURATION],
    [0.96, 1],
    {
      easing: easeOutQuint,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  return (
    <div
      className={styles.slide}
      style={{
        justifyContent: "space-between",
        padding: "150px 200px",
      }}
    >
      <div
        style={{
          fontSize: 56,
          fontWeight: 700,
          letterSpacing: "-0.02em",
          color: "#09090b",
          opacity: intro.opacity,
          transform: `translateY(${intro.translateY}px)`,
          willChange: "opacity, transform",
          textAlign: "center",
        }}
      >
        Introducing
      </div>
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            fontSize: 360,
            lineHeight: "320px",
            fontWeight: 700,
            letterSpacing: "-0.045em",
            color: "#09090b",
            opacity: word.opacity,
            transform: `translateY(${word.translateY}px) scale(${wordScale})`,
            transformOrigin: "center",
            willChange: "opacity, transform",
          }}
        >
          Almanac
        </div>
      </div>
      <div
        style={{
          textAlign: "center",
          fontSize: 44,
          lineHeight: "56px",
          fontWeight: 500,
          color: "#52525b",
          opacity: sub.opacity,
          transform: `translateY(${sub.translateY}px)`,
          willChange: "opacity, transform",
          maxWidth: 1300,
        }}
      >
        <div style={{ fontWeight: 700, color: "#09090b", marginBottom: 8 }}>
          <RevealText
            text="Shared memory for browser agents."
            step={2}
            localFrame={localFrame}
            stagger={1}
          />
        </div>
        <div>
          <RevealText
            text="Replay proven flows instead of relearning every site."
            step={2}
            localFrame={localFrame}
            stagger={1}
          />
        </div>
      </div>
    </div>
  );
};
