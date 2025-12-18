"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import FadeIn from "./fade-in";
import styles from "./animation-demo.module.css";

const animations = {
  "fade-in": FadeIn,
} as const;

export function AnimationDemo({ slug }: { slug: string }) {
  const [replayKey, setReplayKey] = React.useState(0);

  const Component =
    (animations as Record<string, React.ComponentType | undefined>)[slug];

  return (
    <div className={styles.root}>
      <div className={styles.controls}>
        <div className={styles.controlsLabel}>Replay animation</div>
        <Button variant="outline" onClick={() => setReplayKey((k) => k + 1)}>
          Replay
        </Button>
      </div>

      <div className={styles.panel}>
        {Component ? (
          <Component key={replayKey} />
        ) : (
          <div className={styles.missing}>
            No component implemented for <span className={styles.slug}>{slug}</span>{" "}
            yet.
          </div>
        )}
      </div>
    </div>
  );
}


