import React from "react";
import { interpolate } from "remotion";
import styles from "../slide.module.css";
import { stepReveal } from "../reveal";
import { RevealText } from "../RevealText";
import { STEP_DURATION } from "../config";
import { easeOutQuint } from "../easing";

export const FasterSlide: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  // step 0: title
  // step 1: Without Almanac bar (full width)
  // step 2: With Almanac bar (13.2% width)
  // step 3: 7.5× faster callout

  const withoutLabel = stepReveal({ step: 1, localFrame, y: 14 });
  const withoutBar = interpolate(
    localFrame,
    [4, 4 + 26],
    [0, 1],
    {
      easing: easeOutQuint,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const withLabel = stepReveal({ step: 2, localFrame, y: 14 });
  const withBar = interpolate(
    localFrame,
    [STEP_DURATION + 4, STEP_DURATION + 30],
    [0, 1],
    {
      easing: easeOutQuint,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const callout = stepReveal({ step: 3, localFrame, y: 18 });
  const calloutScale = interpolate(
    localFrame,
    [2 * STEP_DURATION, 3 * STEP_DURATION],
    [0.94, 1],
    {
      easing: easeOutQuint,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  return (
    <div className={styles.slide}>
      <h1 className={styles.title}>
        <RevealText
          text={"Agent uses the cheatsheet\nto navigate the site faster"}
          step={0}
          localFrame={localFrame}
          byLine
        />
      </h1>
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 56,
          width: "100%",
          maxWidth: 1216,
          marginTop: 40,
        }}
      >
        <BarRow
          label="Without Almanac"
          value="68s"
          bold={false}
          fillColor="#a1a1aa"
          fillFraction={withoutBar}
          labelReveal={withoutLabel}
        />
        <BarRow
          label="With Almanac"
          value="9s"
          bold={true}
          fillColor="linear-gradient(90deg, #410000 0%, #7a0e0e 100%)"
          fillFraction={withBar * 0.132}
          labelReveal={withLabel}
        />
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            justifyContent: "center",
            gap: 24,
            paddingTop: 20,
            opacity: callout.opacity,
            transform: `translateY(${callout.translateY}px) scale(${calloutScale})`,
            willChange: "opacity, transform",
          }}
        >
          <div
            style={{
              fontSize: 144,
              lineHeight: "144px",
              fontWeight: 700,
              color: "#09090b",
              letterSpacing: "-0.04em",
            }}
          >
            7.5×
          </div>
          <div
            style={{
              fontSize: 48,
              fontWeight: 500,
              color: "#52525b",
              letterSpacing: "-0.01em",
            }}
          >
            faster, same task
          </div>
        </div>
      </div>
    </div>
  );
};

type BarRowProps = {
  label: string;
  value: string;
  bold: boolean;
  fillColor: string;
  fillFraction: number;
  labelReveal: { opacity: number; translateY: number };
};

const BarRow: React.FC<BarRowProps> = ({
  label,
  value,
  bold,
  fillColor,
  fillFraction,
  labelReveal,
}) => {
  const isGradient = fillColor.startsWith("linear-gradient");
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 18,
        opacity: labelReveal.opacity,
        transform: `translateY(${labelReveal.translateY}px)`,
        willChange: "opacity, transform",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            fontSize: 40,
            fontWeight: bold ? 700 : 500,
            color: bold ? "#09090b" : "#71717a",
            letterSpacing: "-0.005em",
          }}
        >
          {label}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: 6,
            fontSize: 80,
            fontWeight: 700,
            color: "#09090b",
            letterSpacing: "-0.02em",
            lineHeight: "80px",
          }}
        >
          {value.replace(/s$/, "")}
          <span style={{ fontSize: 44, color: "#71717a", fontWeight: 500 }}>s</span>
        </div>
      </div>
      <div
        style={{
          height: 44,
          background: "#e4e4e7",
          borderRadius: 10,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${Math.max(0, Math.min(1, fillFraction)) * 100}%`,
            ...(isGradient
              ? { backgroundImage: fillColor }
              : { background: fillColor }),
          }}
        />
      </div>
    </div>
  );
};
