import { spring } from "remotion";
import { FPS, STEP_DURATION } from "./config";

export type RevealOptions = {
  step: number;
  localFrame: number;
  y?: number;
  stagger?: number;
  /** Override when the reveal begins (in local frames). */
  beginAt?: number;
};

export type RevealState = {
  opacity: number;
  translateY: number;
  progress: number;
};

/**
 * Plain function (not a hook). Step 0 is always fully visible — the slide
 * arrives with it via the transition. Subsequent steps reveal during a
 * STEP_DURATION-long window that starts when the previous step finished:
 * step k reveals during local frames
 * [(k - 1) * STEP_DURATION, k * STEP_DURATION].
 */
export const stepReveal = ({
  step,
  localFrame,
  y = 14,
  stagger = 0,
  beginAt,
}: RevealOptions): RevealState => {
  if (step <= 0) {
    return { opacity: 1, translateY: 0, progress: 1 };
  }
  const start = (beginAt ?? (step - 1) * STEP_DURATION) + stagger;
  const progress = spring({
    frame: localFrame - start,
    fps: FPS,
    config: { damping: 200, mass: 0.6, stiffness: 110 },
    durationInFrames: STEP_DURATION,
  });
  return {
    opacity: progress,
    translateY: (1 - progress) * y,
    progress,
  };
};
