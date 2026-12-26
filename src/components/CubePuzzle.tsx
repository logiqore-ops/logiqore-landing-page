import { useEffect, useRef, useState } from "react";
import { CUBE_PUZZLE as COPY } from "@/src/lib/content";
import type { CubeGame, CubeState } from "@/src/lib/cubeGame";

const BUTTON =
  "min-h-[44px] cursor-pointer font-medium underline decoration-gold decoration-2 underline-offset-[6px] aria-disabled:cursor-default aria-disabled:opacity-40";

/** The hero's playable 3D cube. Loaded after the page, so the text never waits for it. */
export function CubePuzzle() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameRef = useRef<CubeGame>(null);
  const [state, setState] = useState<CubeState | null>(null);

  useEffect(() => {
    let cancelled = false;
    import("@/src/lib/cubeGame")
      .then(({ createCubeGame }) => {
        if (cancelled) return;
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        gameRef.current = createCubeGame(canvasRef.current!, reduced, setState);
      })
      .catch((error) => console.warn("[CubePuzzle] 3D is not available", error));
    return () => {
      cancelled = true;
      gameRef.current?.dispose();
      gameRef.current = null;
    };
  }, []);

  const won = state?.solved && state.turns > 0;

  return (
    <div className={`w-full max-w-[600px] justify-self-center transition-opacity duration-700 ${state ? "" : "invisible opacity-0"}`}>
      <canvas
        ref={canvasRef}
        tabIndex={0}
        role="application"
        aria-label={COPY.instructions}
        className="block aspect-square w-full touch-pan-y select-none"
      />
      <div className="type-small flex flex-wrap items-center justify-between gap-x-6">
        <p role="status" className="text-muted">
          {won ? COPY.solved(state.turns) : COPY.hint}
        </p>
        <div className="flex gap-6">
          <button type="button" aria-disabled={state?.busy} onClick={() => gameRef.current?.shuffle()} className={BUTTON}>
            {COPY.shuffle}
          </button>
          <button
            type="button"
            aria-disabled={state?.busy || state?.solved}
            onClick={() => !state?.solved && gameRef.current?.solve()}
            className={BUTTON}
          >
            {COPY.solve}
          </button>
        </div>
      </div>
    </div>
  );
}
