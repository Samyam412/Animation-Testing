"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { MotionAnimations } from "../../../components/animations";

import { HoverEffects } from "../../../components/hover-animation";
import { ThreeDModel } from "../../../components/3D-model";
import SataliteMap from "../../../components/satalite-map";

import styles from "./animation-demo.module.css";

const animations = {
  "motion-animations": MotionAnimations,
  "hover-effects": HoverEffects,
  "3d-model": ThreeDModel,
  "satalite-map": SataliteMap,
} as const;

export function AnimationDemo({ slug }: { slug: string }) {
  const [replayKey, setReplayKey] = React.useState(0);

  const Component = (
    animations as Record<string, React.ComponentType | undefined>
  )[slug];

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
            No component implemented for{" "}
            <span className={styles.slug}>{slug}</span> yet.
          </div>
        )}
      </div>
    </div>
  );
}
