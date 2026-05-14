import { useCallback, useEffect, useRef, useState } from "react";
import type { PlayerRef } from "@remotion/player";
import { timeline } from "./config";

const clamp = (v: number, lo: number, hi: number) =>
  Math.max(lo, Math.min(hi, v));

export type PlayerControl = {
  checkpointIndex: number;
  totalCheckpoints: number;
  isFullscreen: boolean;
};

/**
 * Keyboard-driven, checkpoint-based navigation for an interactive deck.
 *
 * - Forward (→ / Space): play() until target frame, then pause + seek exactly.
 * - Back (← / Shift+Space): snap to previous checkpoint.
 * - Home / End: jump to first / last checkpoint.
 * - F: toggle player fullscreen. Esc: exit.
 *
 * Forward motion plays through frames so animations interpolate smoothly;
 * back motion snap-seeks since Remotion's player does not play in reverse.
 */
export const usePlayerControl = (
  playerRef: React.RefObject<PlayerRef>,
  containerRef: React.RefObject<HTMLElement>,
): PlayerControl => {
  const checkpoints = timeline.checkpoints;
  const pendingTargetRef = useRef<number | null>(null);
  const checkpointIndexRef = useRef(0);
  const [checkpointIndex, setCheckpointIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const setIndex = useCallback((idx: number) => {
    checkpointIndexRef.current = idx;
    setCheckpointIndex(idx);
  }, []);

  const goTo = useCallback(
    (newIdx: number, mode: "play" | "snap") => {
      const player = playerRef.current;
      if (!player) return;
      const clamped = clamp(newIdx, 0, checkpoints.length - 1);
      if (clamped === checkpointIndexRef.current) return;
      const target = checkpoints[clamped].globalFrame;
      const current = player.getCurrentFrame();
      if (mode === "play" && target > current) {
        pendingTargetRef.current = target;
        player.play();
      } else {
        pendingTargetRef.current = null;
        player.pause();
        player.seekTo(target);
      }
      setIndex(clamped);
    },
    [checkpoints, playerRef, setIndex],
  );

  const advance = useCallback(
    (delta: number) => goTo(checkpointIndexRef.current + delta, "play"),
    [goTo],
  );

  const jumpToSlide = useCallback(
    (direction: "first" | "last") => {
      if (direction === "first") {
        goTo(0, "snap");
      } else {
        const lastWindow = timeline.windows[timeline.windows.length - 1];
        const firstOfLastSlide = checkpoints.findIndex(
          (c) => c.slideIndex === lastWindow.index && c.stepIndex === 0,
        );
        goTo(firstOfLastSlide, "snap");
      }
    },
    [checkpoints, goTo],
  );

  const toggleFullscreen = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    if (document.fullscreenElement === el) {
      document.exitFullscreen().catch(() => {});
    } else {
      el.requestFullscreen().catch(() => {});
    }
  }, [containerRef]);

  // Pause-at-target while playing forward
  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;
    const handler = (e: { detail: { frame: number } }) => {
      const target = pendingTargetRef.current;
      if (target === null) return;
      if (e.detail.frame >= target) {
        pendingTargetRef.current = null;
        player.pause();
        player.seekTo(target);
      }
    };
    player.addEventListener("frameupdate", handler);
    return () => {
      player.removeEventListener("frameupdate", handler);
    };
  }, [playerRef]);

  // Keyboard handlers
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      )
        return;

      if (e.key === "ArrowRight" || (e.key === " " && !e.shiftKey)) {
        e.preventDefault();
        advance(+1);
      } else if (e.key === "ArrowLeft" || (e.key === " " && e.shiftKey)) {
        e.preventDefault();
        advance(-1);
      } else if (e.key === "Home") {
        e.preventDefault();
        jumpToSlide("first");
      } else if (e.key === "End") {
        e.preventDefault();
        jumpToSlide("last");
      } else if (e.key === "f" || e.key === "F") {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key === "Escape") {
        if (document.fullscreenElement) {
          e.preventDefault();
          document.exitFullscreen().catch(() => {});
        }
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [advance, jumpToSlide, toggleFullscreen]);

  // Track fullscreen state
  useEffect(() => {
    const onChange = () => {
      setIsFullscreen(document.fullscreenElement === containerRef.current);
    };
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, [containerRef]);

  return {
    checkpointIndex,
    totalCheckpoints: checkpoints.length,
    isFullscreen,
  };
};
