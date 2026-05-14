export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;

export const STEP_DURATION = 22;
export const TRANSITION_DURATION = 30;

export type SlideId = "broken" | "intro" | "crawl" | "call" | "faster";

export type SlideConfig = {
  id: SlideId;
  numSteps: number;
};

export const slides: SlideConfig[] = [
  { id: "broken", numSteps: 4 },
  { id: "intro", numSteps: 3 },
  { id: "crawl", numSteps: 3 },
  { id: "call", numSteps: 3 },
  { id: "faster", numSteps: 4 },
];

export type SlideWindow = {
  id: SlideId;
  index: number;
  numSteps: number;
  start: number;
  end: number;
  hasIn: boolean;
  hasOut: boolean;
  checkpoints: number[];
};

export type Checkpoint = {
  globalFrame: number;
  slideIndex: number;
  stepIndex: number;
};

const buildTimeline = () => {
  const windows: SlideWindow[] = [];
  const checkpoints: Checkpoint[] = [];
  let cursor = 0;
  slides.forEach((s, i) => {
    if (i > 0) cursor += TRANSITION_DURATION;
    const start = cursor;
    const internal = s.numSteps * STEP_DURATION;
    const end = start + internal;
    const stepFrames: number[] = [];
    for (let k = 0; k < s.numSteps; k++) {
      const f = start + k * STEP_DURATION;
      stepFrames.push(f);
      checkpoints.push({ globalFrame: f, slideIndex: i, stepIndex: k });
    }
    windows.push({
      id: s.id,
      index: i,
      numSteps: s.numSteps,
      start,
      end,
      hasIn: i > 0,
      hasOut: i < slides.length - 1,
      checkpoints: stepFrames,
    });
    cursor = end;
  });
  const totalFrames = cursor;
  return { windows, checkpoints, totalFrames };
};

export const timeline = buildTimeline();
