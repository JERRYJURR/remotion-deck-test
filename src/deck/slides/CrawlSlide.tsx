import React from "react";
import { interpolate } from "remotion";
import styles from "../slide.module.css";
import { stepReveal } from "../reveal";
import { RevealText } from "../RevealText";
import { STEP_DURATION } from "../config";
import { easeOutQuint } from "../easing";

const pages = [
  "stripe.com/docs",
  "github.com/explore",
  "amazon.com/cart",
  "linkedin.com/jobs",
];

export const CrawlSlide: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  // Pages stagger in at step 1
  // Arrow + database appear at step 2

  // Arrow drawing animation during step 2
  const arrowProgress = interpolate(
    localFrame,
    [STEP_DURATION, STEP_DURATION + 22],
    [0, 1],
    {
      easing: easeOutQuint,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const dbReveal = stepReveal({ step: 2, localFrame, y: 24, stagger: 6 });

  return (
    <div className={styles.slide}>
      <h1 className={styles.title}>
        <RevealText
          text={"We crawl the web and fill a\nNia database with notes"}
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
          marginTop: 60,
          width: "100%",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
            width: 440,
          }}
        >
          {pages.map((url, i) => {
            const r = stepReveal({
              step: 1,
              localFrame,
              y: 18,
              stagger: i * 3,
            });
            return (
              <div
                key={url}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  padding: "26px 36px",
                  background: "#ffffff",
                  border: "1px solid #e4e4e7",
                  borderRadius: 18,
                  opacity: r.opacity,
                  transform: `translateY(${r.translateY}px)`,
                  willChange: "opacity, transform",
                  boxShadow: "0 8px 24px -16px rgba(9, 9, 11, 0.08)",
                }}
              >
                <div
                  style={{
                    width: 18,
                    height: 18,
                    borderRadius: 999,
                    background: "#d4d4d8",
                    flexShrink: 0,
                  }}
                />
                <div
                  style={{
                    fontSize: 30,
                    fontWeight: 500,
                    color: "#52525b",
                  }}
                >
                  {url}
                </div>
              </div>
            );
          })}
        </div>

        <Arrow progress={arrowProgress} />

        <div
          style={{
            width: 440,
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
              fontSize: 138,
              lineHeight: "138px",
              fontWeight: 700,
              color: "#ffffff",
              letterSpacing: "-0.03em",
            }}
          >
            Nia
          </div>
          <div
            style={{
              fontSize: 26,
              fontWeight: 500,
              color: "rgba(255, 255, 255, 0.7)",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            database
          </div>
        </div>
      </div>
    </div>
  );
};

const Arrow: React.FC<{ progress: number }> = ({ progress }) => {
  const lineWidth = 140 * progress;
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        opacity: progress > 0 ? 1 : 0,
      }}
    >
      <div
        style={{
          width: lineWidth,
          height: 8,
          background: "#09090b",
          transition: "none",
        }}
      />
      <div
        style={{
          width: 0,
          height: 0,
          borderTop: "18px solid transparent",
          borderBottom: "18px solid transparent",
          borderLeft: `28px solid #09090b`,
          opacity: progress > 0.85 ? 1 : 0,
        }}
      />
    </div>
  );
};
