import React from "react";
import { stepReveal } from "./reveal";

type Props = {
  text: string;
  step: number;
  localFrame: number;
  /** Frames between word reveals. */
  stagger?: number;
  y?: number;
  /** Stagger by line instead of word. */
  byLine?: boolean;
};

export const RevealText: React.FC<Props> = ({
  text,
  step,
  localFrame,
  stagger = 2,
  y = 14,
  byLine = false,
}) => {
  const units = byLine ? text.split("\n") : text.split(" ");
  return (
    <>
      {units.map((unit, i) => {
        const r = stepReveal({
          step,
          localFrame,
          stagger: i * stagger,
          y,
        });
        return (
          <React.Fragment key={i}>
            <span
              style={{
                display: "inline-block",
                opacity: r.opacity,
                transform: `translateY(${r.translateY}px)`,
                willChange: "opacity, transform",
              }}
            >
              {unit}
            </span>
            {!byLine && i < units.length - 1 && " "}
            {byLine && i < units.length - 1 && <br />}
          </React.Fragment>
        );
      })}
    </>
  );
};
