"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Gamepad2,
  Pause,
  Play,
  RotateCcw,
  Trophy,
} from "lucide-react";
import { useRetro } from "@/components/retro-provider";
import {
  PixelBrickStrip,
  PixelCoinIcon,
  PixelCorners,
  PixelHeartIcon,
  PixelSlime,
  PixelStageTag,
} from "@/components/pixel-ornaments";
import {
  GAME_HEIGHT,
  GAME_WIDTH,
  STAGES,
  createWorld,
  getSnapshot,
  playPlatformerSfx,
  renderWorld,
  stepWorld,
  type GameSnapshot,
  type GameWorld,
  type InputState,
  type SfxKind,
} from "@/lib/platformer-engine";

const BEST_SCORE_KEY = "pixel-forge-platformer-best";
const BEST_SCORE_EVENT = "pixel-forge-platformer-best-change";

function subscribeBestScore(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(BEST_SCORE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(BEST_SCORE_EVENT, callback);
  };
}

function readBestScoreSnapshot(): number {
  try {
    const saved = window.localStorage.getItem(BEST_SCORE_KEY);
    if (!saved) return 0;
    const parsed = Number.parseInt(saved, 10);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

function getServerBestScoreSnapshot(): number {
  return 0;
}

export function PixelPlatformerSection() {
  const { sfxEnabled, playHover, playClick } = useRetro();

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const worldRef = useRef<GameWorld>(createWorld(0, "TITLE"));
  const audioCtxRef = useRef<AudioContext | null>(null);
  const sfxEnabledRef = useRef(sfxEnabled);

  const inputRef = useRef<InputState>({
    left: false,
    right: false,
    jumpHeld: false,
    jumpPressed: false,
  });

  const [snapshot, setSnapshot] = useState<GameSnapshot>(() =>
    getSnapshot(createWorld(0, "TITLE"))
  );
  const bestScore = useSyncExternalStore(
    subscribeBestScore,
    readBestScoreSnapshot,
    getServerBestScoreSnapshot
  );

  useEffect(() => {
    sfxEnabledRef.current = sfxEnabled;
  }, [sfxEnabled]);

  const getAudioCtx = useCallback(() => {
    if (typeof window === "undefined") return null;
    if (!audioCtxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        audioCtxRef.current = new AudioCtx();
      }
    }
    if (audioCtxRef.current?.state === "suspended") {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  }, []);

  const triggerSfx = useCallback(
    (kind: SfxKind) => {
      if (!sfxEnabledRef.current) return;
      playPlatformerSfx(getAudioCtx(), kind);
    },
    [getAudioCtx]
  );

  const syncBestScore = useCallback((score: number) => {
    const current = readBestScoreSnapshot();
    if (score <= current) return;
    try {
      window.localStorage.setItem(BEST_SCORE_KEY, String(score));
      window.dispatchEvent(new Event(BEST_SCORE_EVENT));
    } catch {
      // Ignore storage write issues
    }
  }, []);

  const startStage = useCallback(
    (stageIndex: number, resetScore = true) => {
      playClick();
      getAudioCtx();
      const prev = worldRef.current;
      worldRef.current = createWorld(
        stageIndex,
        "PLAYING",
        resetScore ? 0 : prev.score,
        3,
        resetScore ? 0 : prev.elapsedSeconds
      );
      inputRef.current = {
        left: false,
        right: false,
        jumpHeld: false,
        jumpPressed: false,
      };
      setSnapshot(getSnapshot(worldRef.current));
    },
    [playClick, getAudioCtx]
  );

  const togglePause = useCallback(() => {
    const w = worldRef.current;
    if (w.mode === "PLAYING") {
      w.mode = "PAUSED";
      setSnapshot(getSnapshot(w));
    } else if (w.mode === "PAUSED") {
      w.mode = "PLAYING";
      setSnapshot(getSnapshot(w));
    }
  }, []);

  // Main requestAnimationFrame loop
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();
    let hudAccum = 0;

    const frame = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      const prevMode = worldRef.current.mode;
      const prevScore = worldRef.current.score;
      const prevHp = worldRef.current.hp;
      const prevCoins = worldRef.current.collectedCoins;
      const prevStage = worldRef.current.stageIndex;

      worldRef.current = stepWorld(
        worldRef.current,
        inputRef.current,
        dt,
        triggerSfx
      );
      inputRef.current.jumpPressed = false;

      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (ctx) {
        renderWorld(ctx, worldRef.current);
      }

      hudAccum += dt;
      const w = worldRef.current;
      const changed =
        w.mode !== prevMode ||
        w.score !== prevScore ||
        w.hp !== prevHp ||
        w.collectedCoins !== prevCoins ||
        w.stageIndex !== prevStage;

      if (changed || hudAccum >= 0.25) {
        hudAccum = 0;
        setSnapshot(getSnapshot(w));
        if (w.score > 0) {
          syncBestScore(w.score);
        }
      }

      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);
    return () => window.cancelAnimationFrame(rafId);
  }, [triggerSfx, syncBestScore]);

  // Keyboard controls (only hijacks scroll keys while actively playing)
  useEffect(() => {
    const isTypingTarget = (target: EventTarget | null) => {
      if (!(target instanceof HTMLElement)) return false;
      const tag = target.tagName;
      return tag === "INPUT" || tag === "TEXTAREA" || target.isContentEditable;
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (isTypingTarget(e.target)) return;

      const mode = worldRef.current.mode;
      const code = e.code;

      if (code === "KeyP" && (mode === "PLAYING" || mode === "PAUSED")) {
        e.preventDefault();
        togglePause();
        return;
      }

      if (code === "KeyR" && (mode === "PLAYING" || mode === "GAME_OVER")) {
        e.preventDefault();
        startStage(
          mode === "GAME_OVER" ? 0 : worldRef.current.stageIndex,
          mode === "GAME_OVER"
        );
        return;
      }

      if (mode !== "PLAYING") return;

      if (code === "ArrowLeft" || code === "KeyA") {
        e.preventDefault();
        inputRef.current.left = true;
      } else if (code === "ArrowRight" || code === "KeyD") {
        e.preventDefault();
        inputRef.current.right = true;
      } else if (
        code === "Space" ||
        code === "ArrowUp" ||
        code === "KeyW" ||
        code === "KeyZ"
      ) {
        e.preventDefault();
        if (!inputRef.current.jumpHeld) {
          inputRef.current.jumpPressed = true;
        }
        inputRef.current.jumpHeld = true;
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const code = e.code;
      if (code === "ArrowLeft" || code === "KeyA") {
        inputRef.current.left = false;
      } else if (code === "ArrowRight" || code === "KeyD") {
        inputRef.current.right = false;
      } else if (
        code === "Space" ||
        code === "ArrowUp" ||
        code === "KeyW" ||
        code === "KeyZ"
      ) {
        inputRef.current.jumpHeld = false;
      }
    };

    const handleBlur = () => {
      inputRef.current.left = false;
      inputRef.current.right = false;
      inputRef.current.jumpHeld = false;
      inputRef.current.jumpPressed = false;
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("blur", handleBlur);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("blur", handleBlur);
    };
  }, [startStage, togglePause]);

  // Touch / pointer D-pad helpers
  const setMoveInput = (dir: "left" | "right", pressed: boolean) => {
    inputRef.current[dir] = pressed;
  };

  const setJumpInput = (pressed: boolean) => {
    if (pressed && !inputRef.current.jumpHeld) {
      inputRef.current.jumpPressed = true;
    }
    inputRef.current.jumpHeld = pressed;
  };

  return (
    <section id="arcade" className="relative bg-biome-arcade-carpet">
      <PixelBrickStrip accent="#2CE8A2" />

      <div className="mx-auto max-w-6xl px-4 py-16">
        {/* Section Header */}
        <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <PixelStageTag
              stage="BONUS STAGE"
              biome="MINI ARCADE // PLAYABLE 2D PLATFORMER"
              color="#2CE8A2"
            />
            <div className="mt-3 flex items-center gap-3">
              <Gamepad2 className="h-8 w-8 shrink-0 text-[#FFB800]" />
              <h2 className="font-pixel text-xl text-[#F4F4F6] sm:text-2xl">
                PIXEL RUNNER 16-BIT
              </h2>
              <PixelSlime
                color="#FF6B9D"
                className="ml-1 hidden h-7 w-9 sm:block"
              />
            </div>
            <p className="mt-2 max-w-2xl font-mono text-xs leading-relaxed text-[#98A2BD] sm:text-sm">
              Mini game platformer 2D retro langsung di browser dengan{" "}
              <span className="text-[#2CE8A2]">coyote time</span> &amp;{" "}
              <span className="text-[#FFB800]">jump buffering</span>. Kumpulkan
              koin, injak slime, dan capai bendera finish di 3 stage!
            </p>
          </div>

          {/* Stage Selector Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {STAGES.map((st, idx) => {
              const active = snapshot.stageIndex === idx;
              return (
                <button
                  key={st.code}
                  type="button"
                  onMouseEnter={playHover}
                  onClick={() => startStage(idx, idx === 0)}
                  className={`pixel-btn px-3 py-1.5 font-pixel-alt text-xs ${
                    active
                      ? "border-[#2CE8A2] bg-[#2CE8A2] text-[#121520] hover:text-[#121520]"
                      : "text-[#98A2BD]"
                  }`}
                >
                  STAGE {st.code}
                </button>
              );
            })}
          </div>
        </div>

        {/* Arcade Cabinet Frame */}
        <div className="relative pixel-box-mint p-4 sm:p-6">
          <PixelCorners color="#FFB800" />

          {/* In-Game Arcade HUD */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-2 border-[#36415E] bg-[#0D1019] px-3.5 py-2.5 font-pixel-alt text-xs">
            <div className="flex flex-wrap items-center gap-4">
              {/* HP Hearts */}
              <div className="flex items-center gap-1" aria-label={`HP ${snapshot.hp} of ${snapshot.maxHp}`}>
                {Array.from({ length: snapshot.maxHp }).map((_, i) => (
                  <span
                    key={i}
                    className={i < snapshot.hp ? "opacity-100" : "opacity-25 grayscale"}
                  >
                    <PixelHeartIcon className="h-4 w-4" />
                  </span>
                ))}
              </div>

              <span className="text-[#2CE8A2]">
                {snapshot.stageCode} {snapshot.stageName}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-[#D6DCE8]">
              <span className="inline-flex items-center gap-1.5">
                <PixelCoinIcon className="h-3.5 w-3.5" />
                <span>
                  {snapshot.coins}/{snapshot.totalCoins}
                </span>
              </span>
              <span>
                SCORE:{" "}
                <strong className="text-[#FFB800]">
                  {String(snapshot.score).padStart(5, "0")}
                </strong>
              </span>
              <span className="hidden sm:inline text-[#98A2BD]">
                BEST:{" "}
                <strong className="text-[#60A5FA]">
                  {String(bestScore).padStart(5, "0")}
                </strong>
              </span>
            </div>
          </div>

          {/* Canvas Viewport */}
          <div className="relative mx-auto w-full max-w-4xl overflow-hidden border-4 border-[#36415E] bg-[#0B1024]">
            <canvas
              ref={canvasRef}
              width={GAME_WIDTH}
              height={GAME_HEIGHT}
              className="block aspect-[5/3] w-full pixelated"
            />

            {/* TITLE OVERLAY */}
            {snapshot.mode === "TITLE" && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#090B12]/75 p-4 text-center backdrop-blur-[1px]">
                <span className="mb-2 border-2 border-[#FFB800] bg-[#FFB800]/15 px-2.5 py-0.5 font-pixel-alt text-[11px] text-[#FFB800]">
                  INSERT COIN // 3 STAGES
                </span>
                <h3 className="font-pixel text-base text-[#F4F4F6] sm:text-xl">
                  PIXEL RUNNER
                </h3>
                <p className="mt-2 max-w-md font-mono text-xs text-[#D6DCE8]">
                  Gunakan <strong className="text-[#2CE8A2]">WASD / Arrow</strong>{" "}
                  untuk bergerak dan{" "}
                  <strong className="text-[#FFB800]">Space / W / ↑</strong>{" "}
                  untuk melompat.
                </p>
                <button
                  type="button"
                  onMouseEnter={playHover}
                  onClick={() => startStage(0, true)}
                  className="pixel-btn pixel-btn-primary mt-5 px-6 py-3 font-pixel text-xs"
                >
                  <Play className="h-4 w-4" />
                  <span>PRESS START</span>
                </button>
              </div>
            )}

            {/* PAUSED OVERLAY */}
            {snapshot.mode === "PAUSED" && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#090B12]/80 p-4 text-center">
                <h3 className="font-pixel text-lg text-[#FFB800]">PAUSED</h3>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={togglePause}
                    className="pixel-btn pixel-btn-mint px-5 py-2.5 font-pixel text-xs"
                  >
                    <Play className="h-3.5 w-3.5" />
                    <span>RESUME</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => startStage(snapshot.stageIndex, false)}
                    className="pixel-btn px-4 py-2.5 font-pixel text-xs"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>RESTART</span>
                  </button>
                </div>
              </div>
            )}

            {/* STAGE CLEAR OVERLAY */}
            {snapshot.mode === "STAGE_CLEAR" && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#090B12]/60 p-4 text-center">
                <span className="font-pixel text-base text-[#2CE8A2] sm:text-xl">
                  STAGE {snapshot.stageCode} CLEAR!
                </span>
                <p className="mt-2 font-mono text-xs text-[#FFB800]">
                  +500 CLEAR BONUS // LOADING NEXT STAGE...
                </p>
              </div>
            )}

            {/* GAME OVER OVERLAY */}
            {snapshot.mode === "GAME_OVER" && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#090B12]/85 p-4 text-center">
                <h3 className="font-pixel text-lg text-[#FF6B9D] sm:text-xl">
                  GAME OVER
                </h3>
                <p className="mt-2 font-mono text-xs text-[#D6DCE8]">
                  SCORE:{" "}
                  <strong className="text-[#FFB800]">{snapshot.score}</strong>{" "}
                  &bull; BEST:{" "}
                  <strong className="text-[#60A5FA]">{bestScore}</strong>
                </p>
                <button
                  type="button"
                  onMouseEnter={playHover}
                  onClick={() => startStage(0, true)}
                  className="pixel-btn pixel-btn-primary mt-5 px-6 py-2.5 font-pixel text-xs"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>TRY AGAIN</span>
                </button>
              </div>
            )}

            {/* VICTORY OVERLAY */}
            {snapshot.mode === "VICTORY" && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#090B12]/85 p-4 text-center">
                <Trophy className="mb-2 h-10 w-10 text-[#FFB800]" />
                <h3 className="font-pixel text-base text-[#2CE8A2] sm:text-xl">
                  ALL STAGES CLEAR!
                </h3>
                <p className="mt-2 font-mono text-xs text-[#D6DCE8]">
                  FINAL SCORE:{" "}
                  <strong className="text-[#FFB800]">{snapshot.score}</strong>{" "}
                  &bull; TIME:{" "}
                  <strong className="text-[#60A5FA]">
                    {snapshot.elapsedSeconds}s
                  </strong>
                </p>
                <button
                  type="button"
                  onMouseEnter={playHover}
                  onClick={() => startStage(0, true)}
                  className="pixel-btn pixel-btn-mint mt-5 px-6 py-2.5 font-pixel text-xs"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>PLAY AGAIN</span>
                </button>
              </div>
            )}
          </div>

          {/* Controls Bar: Keyboard Legend + Action Buttons + Touch D-Pad */}
          <div className="mx-auto mt-4 flex max-w-4xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            {/* Touch / On-Screen Arcade Controls */}
            <div className="flex items-center justify-between gap-3 sm:justify-start">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Move Left"
                  onPointerDown={() => setMoveInput("left", true)}
                  onPointerUp={() => setMoveInput("left", false)}
                  onPointerLeave={() => setMoveInput("left", false)}
                  onPointerCancel={() => setMoveInput("left", false)}
                  className="pixel-btn h-12 w-12 select-none touch-none p-0"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  aria-label="Move Right"
                  onPointerDown={() => setMoveInput("right", true)}
                  onPointerUp={() => setMoveInput("right", false)}
                  onPointerLeave={() => setMoveInput("right", false)}
                  onPointerCancel={() => setMoveInput("right", false)}
                  className="pixel-btn h-12 w-12 select-none touch-none p-0"
                >
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>

              <button
                type="button"
                aria-label="Jump"
                onPointerDown={() => {
                  if (worldRef.current.mode === "TITLE") {
                    startStage(0, true);
                  } else {
                    setJumpInput(true);
                  }
                }}
                onPointerUp={() => setJumpInput(false)}
                onPointerLeave={() => setJumpInput(false)}
                onPointerCancel={() => setJumpInput(false)}
                className="pixel-btn pixel-btn-primary h-12 select-none touch-none px-5 font-pixel text-[10px]"
              >
                <ArrowUp className="h-4 w-4" />
                <span>JUMP</span>
              </button>
            </div>

            {/* Utility Controls & Legend */}
            <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-end">
              <div className="hidden font-mono text-[11px] text-[#98A2BD] md:block">
                <span className="text-[#F4F4F6]">WASD / ←→</span> Move &bull;{" "}
                <span className="text-[#F4F4F6]">Space / W</span> Jump &bull;{" "}
                <span className="text-[#F4F4F6]">P</span> Pause &bull;{" "}
                <span className="text-[#F4F4F6]">R</span> Retry
              </div>

              <div className="flex items-center gap-2">
                {(snapshot.mode === "PLAYING" || snapshot.mode === "PAUSED") && (
                  <button
                    type="button"
                    onMouseEnter={playHover}
                    onClick={togglePause}
                    className="pixel-btn px-3 py-2 font-pixel-alt text-xs"
                  >
                    {snapshot.mode === "PAUSED" ? (
                      <Play className="h-3.5 w-3.5" />
                    ) : (
                      <Pause className="h-3.5 w-3.5" />
                    )}
                    <span>{snapshot.mode === "PAUSED" ? "RESUME" : "PAUSE"}</span>
                  </button>
                )}

                <button
                  type="button"
                  onMouseEnter={playHover}
                  onClick={() => startStage(snapshot.stageIndex, false)}
                  className="pixel-btn px-3 py-2 font-pixel-alt text-xs"
                  title="Restart Current Stage"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>RETRY</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
