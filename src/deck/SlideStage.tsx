import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { TRANSITION_DURATION, type SlideWindow } from "./config";
import { easeInOutQuint } from "./easing";

type Props = {
  window: SlideWindow;
  children: (localFrame: number) => React.ReactNode;
};

/**
 * Renders a slide only when it's in/near its window, and applies the slide+fade
 * transition. The transition out of slide N and the transition in of slide N+1
 * happen on the same window of frames so they crossfade.
 */
export const SlideStage: React.FC<Props> = ({ window, children }) => {
  const frame = useCurrentFrame();

  const inStart = window.hasIn ? window.start - TRANSITION_DURATION : window.start;
  const outEnd = window.hasOut ? window.end + TRANSITION_DURATION : window.end;

  if (frame < inStart || frame > outEnd) return null;

  let opacity = 1;
  let translateX = 0;

  if (window.hasIn && frame < window.start) {
    const t = interpolate(frame, [inStart, window.start], [0, 1], {
      easing: easeInOutQuint,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    opacity = t;
    translateX = (1 - t) * 80;
  } else if (window.hasOut && frame > window.end) {
    const t = interpolate(frame, [window.end, outEnd], [0, 1], {
      easing: easeInOutQuint,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    opacity = 1 - t;
    translateX = -t * 80;
  }

  const localFrame = frame - window.start;

  return (
    <AbsoluteFill
      style={{
        opacity,
        transform: `translateX(${translateX}px)`,
        willChange: "opacity, transform",
      }}
    >
      {children(localFrame)}
    </AbsoluteFill>
  );
};
