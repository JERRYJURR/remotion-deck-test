import { useRef } from "react";
import { Player, type PlayerRef } from "@remotion/player";
import { Deck } from "./deck/Deck";
import { FPS, HEIGHT, WIDTH, timeline } from "./deck/config";
import { usePlayerControl } from "./deck/usePlayerControl";
import styles from "./App.module.css";

export const App: React.FC = () => {
  const playerRef = useRef<PlayerRef>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const { checkpointIndex, totalCheckpoints, isFullscreen } = usePlayerControl(
    playerRef,
    stageRef,
  );

  return (
    <div className={styles.app}>
      <div className={styles.stage} ref={stageRef}>
        <Player
          ref={playerRef}
          component={Deck}
          durationInFrames={timeline.totalFrames}
          compositionWidth={WIDTH}
          compositionHeight={HEIGHT}
          fps={FPS}
          style={{ width: "100%", height: "100%" }}
          controls={false}
          clickToPlay={false}
          doubleClickToFullscreen={false}
          spaceKeyToPlayOrPause={false}
          loop={false}
          showVolumeControls={false}
          allowFullscreen
        />
      </div>
      {!isFullscreen && (
        <div className={styles.hud}>
          <div className={styles.progress}>
            <div className={styles.progressLabel}>
              {String(checkpointIndex + 1).padStart(2, "0")}
              <span className={styles.dim}> / {totalCheckpoints}</span>
            </div>
            <div className={styles.progressBar}>
              <div
                className={styles.progressFill}
                style={{
                  width: `${
                    ((checkpointIndex + 1) / totalCheckpoints) * 100
                  }%`,
                }}
              />
            </div>
          </div>
          <div className={styles.hints}>
            <Hint k="→ / Space">advance</Hint>
            <Hint k="← / ⇧Space">back</Hint>
            <Hint k="Home / End">first / last</Hint>
            <Hint k="F">fullscreen</Hint>
          </div>
        </div>
      )}
    </div>
  );
};

const Hint: React.FC<{ k: string; children: React.ReactNode }> = ({
  k,
  children,
}) => (
  <div className={styles.hint}>
    <kbd className={styles.kbd}>{k}</kbd>
    <span>{children}</span>
  </div>
);
