import React from "react";
import styles from "../slide.module.css";
import { stepReveal } from "../reveal";
import { RevealText } from "../RevealText";

type Stat = {
  label: string;
  value: string;
  unit: string;
  revealAt: number;
};

const stats: Stat[] = [
  { label: "Burns cash", value: "114k", unit: "Tokens per task", revealAt: 1 },
  { label: "Takes forever", value: "68s", unit: "Avg. time per task", revealAt: 2 },
  { label: "Never learns", value: "41%", unit: "Fail rate", revealAt: 3 },
];

export const BrokenSlide: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  return (
    <div className={styles.slide}>
      <div className={styles.titleSection}>
        <h1 className={styles.title}>
          <RevealText
            text="Browser agents are broken."
            step={0}
            localFrame={localFrame}
          />
        </h1>
      </div>
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 64,
          marginTop: 80,
        }}
      >
        {stats.map((s) => (
          <StatCard key={s.label} {...s} localFrame={localFrame} />
        ))}
      </div>
    </div>
  );
};

const StatCard: React.FC<Stat & { localFrame: number }> = ({
  label,
  value,
  unit,
  revealAt,
  localFrame,
}) => {
  const r = stepReveal({ step: revealAt, localFrame, y: 36 });
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 32,
        opacity: r.opacity,
        transform: `translateY(${r.translateY}px)`,
        willChange: "opacity, transform",
      }}
    >
      <div
        style={{
          fontSize: 54,
          lineHeight: "62px",
          fontWeight: 700,
          color: "#09090b",
          letterSpacing: "-0.02em",
        }}
      >
        {label}
      </div>
      <div
        style={{
          width: 420,
          padding: "72px 48px",
          borderRadius: 56,
          backgroundImage:
            "linear-gradient(180deg, #410000 0%, #7a0e0e 100%)",
          boxShadow: "0 30px 80px -40px rgba(122, 14, 14, 0.45)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 28,
        }}
      >
        <div
          style={{
            fontSize: 168,
            lineHeight: "168px",
            fontWeight: 700,
            color: "#ffffff",
            letterSpacing: "-0.04em",
          }}
        >
          {value}
        </div>
        <div
          style={{
            fontSize: 30,
            fontWeight: 500,
            color: "rgba(255, 255, 255, 0.78)",
            textAlign: "center",
          }}
        >
          {unit}
        </div>
      </div>
    </div>
  );
};
