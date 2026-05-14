import React from "react";
import { AbsoluteFill } from "remotion";
import { timeline, type SlideId } from "./config";
import { SlideStage } from "./SlideStage";
import { BrokenSlide } from "./slides/BrokenSlide";
import { IntroSlide } from "./slides/IntroSlide";
import { CrawlSlide } from "./slides/CrawlSlide";
import { CallSlide } from "./slides/CallSlide";
import { FasterSlide } from "./slides/FasterSlide";

const slideRegistry: Record<
  SlideId,
  React.FC<{ localFrame: number }>
> = {
  broken: BrokenSlide,
  intro: IntroSlide,
  crawl: CrawlSlide,
  call: CallSlide,
  faster: FasterSlide,
};

export const Deck: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#0a0a0b" }}>
      {timeline.windows.map((w) => {
        const Slide = slideRegistry[w.id];
        return (
          <SlideStage key={w.id} window={w}>
            {(localFrame) => <Slide localFrame={localFrame} />}
          </SlideStage>
        );
      })}
    </AbsoluteFill>
  );
};
