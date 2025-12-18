"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import FadeIn from "./fade-in";

const animations = {
  "fade-in": FadeIn,
} as const;

export function AnimationDemo({ slug }: { slug: string }) {
  const [replayKey, setReplayKey] = React.useState(0);

  const Component =
    (animations as Record<string, React.ComponentType | undefined>)[slug];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <div className="text-sm text-foreground/70">Replay animation</div>
        <Button variant="outline" onClick={() => setReplayKey((k) => k + 1)}>
          Replay
        </Button>
      </div>

      <div className="rounded-lg border border-dashed border-foreground/15 p-6">
        {Component ? (
          <Component key={replayKey} />
        ) : (
          <div className="text-sm text-foreground/70">
            No component implemented for{" "}
            <span className="font-mono">{slug}</span> yet.
          </div>
        )}
      </div>
    </div>
  );
}


