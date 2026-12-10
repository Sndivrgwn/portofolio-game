"use client";

import {
  Suspense,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { Volume2, VolumeX, Tv, Music } from "lucide-react";

interface RetroContextValue {
  sfxEnabled: boolean;
  crtEnabled: boolean;
  bgmPlaying: boolean;
  hasBgm: boolean;
  toggleSfx: () => void;
  toggleCrt: () => void;
  toggleBgm: () => void;
  playHover: () => void;
  playClick: () => void;
}

const RetroContext = createContext<RetroContextValue>({
  sfxEnabled: true,
  crtEnabled: true,
  bgmPlaying: false,
  hasBgm: false,
  toggleSfx: () => {},
  toggleCrt: () => {},
  toggleBgm: () => {},
  playHover: () => {},
  playClick: () => {},
});

export function useRetro() {
  return useContext(RetroContext);
}

function playSynthBlip(
  ctx: AudioContext,
  freq: number,
  endFreq: number,
  duration: number,
  volume = 0.06
) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "square";
  osc.frequency.setValueAtTime(freq, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(
    endFreq,
    ctx.currentTime + duration
  );

  gain.gain.setValueAtTime(volume, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + duration);
}

interface RetroProviderProps {
  children: ReactNode;
  bgmUrl?: string;
  sfxHoverUrl?: string;
  sfxClickUrl?: string;
  bgmDefaultOn?: boolean;
  sfxDefaultOn?: boolean;
  crtDefaultOn?: boolean;
}

function RetroRouteSync({
  onAdminChange,
}: {
  onAdminChange: (isAdmin: boolean) => void;
}) {
  const pathname = usePathname();

  useEffect(() => {
    onAdminChange(pathname.startsWith("/admin"));
  }, [pathname, onAdminChange]);

  return null;
}

export function RetroProvider({
  children,
  bgmUrl = "",
  sfxHoverUrl = "",
  sfxClickUrl = "",
  bgmDefaultOn = true,
  sfxDefaultOn = true,
  crtDefaultOn = true,
}: RetroProviderProps) {
  const [routeIsAdmin, setRouteIsAdmin] = useState<boolean | null>(null);
  const isAdminRoute = routeIsAdmin !== false;

  const [sfxOverride, setSfxOverride] = useState<{
    forDefault: boolean;
    value: boolean;
  } | null>(null);
  const [crtOverride, setCrtOverride] = useState<{
    forDefault: boolean;
    value: boolean;
  } | null>(null);
  const [bgmOverride, setBgmOverride] = useState<{
    forDefault: boolean;
    value: boolean;
  } | null>(null);

  const sfxEnabled =
    sfxOverride && sfxOverride.forDefault === sfxDefaultOn
      ? sfxOverride.value
      : sfxDefaultOn;

  const crtEnabled =
    crtOverride && crtOverride.forDefault === crtDefaultOn
      ? crtOverride.value
      : crtDefaultOn;

  const bgmEnabled =
    bgmOverride && bgmOverride.forDefault === bgmDefaultOn
      ? bgmOverride.value
      : bgmDefaultOn;

  const audioCtxRef = useRef<AudioContext | null>(null);
  const bgmRef = useRef<HTMLAudioElement | null>(null);
  const bgmSrcRef = useRef<string>("");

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

  const ensureBgmAudio = useCallback((url: string) => {
    if (typeof window === "undefined" || !url) return null;
    if (bgmRef.current && bgmSrcRef.current === url) {
      return bgmRef.current;
    }
    if (bgmRef.current) {
      bgmRef.current.pause();
    }
    const audio = new Audio(url);
    audio.loop = true;
    audio.volume = 0.25;
    bgmRef.current = audio;
    bgmSrcRef.current = url;
    return audio;
  }, []);

  // Manage BGM playback across navigation and browser autoplay restrictions
  useEffect(() => {
    if (!bgmEnabled || !bgmUrl || isAdminRoute) {
      bgmRef.current?.pause();
      return;
    }

    const audio = ensureBgmAudio(bgmUrl);
    if (!audio) return;

    let cancelled = false;
    let listening = false;

    const removeGestureListeners = () => {
      if (!listening) return;
      listening = false;
      window.removeEventListener("pointerdown", handleFirstGesture, true);
      window.removeEventListener("keydown", handleFirstGesture, true);
    };

    const handleFirstGesture = (event: Event) => {
      if (cancelled) {
        removeGestureListeners();
        return;
      }
      if (
        event.target instanceof Element &&
        event.target.closest("[data-bgm-toggle]")
      ) {
        removeGestureListeners();
        return;
      }
      audio
        .play()
        .then(() => {
          removeGestureListeners();
        })
        .catch(() => {});
    };

    if (audio.paused) {
      audio.play().catch(() => {
        if (cancelled || listening) return;
        listening = true;
        window.addEventListener("pointerdown", handleFirstGesture, true);
        window.addEventListener("keydown", handleFirstGesture, true);
      });
    }

    return () => {
      cancelled = true;
      removeGestureListeners();
    };
  }, [bgmEnabled, bgmUrl, isAdminRoute, ensureBgmAudio]);

  // Unlock Web AudioContext on first user gesture when SFX is enabled
  useEffect(() => {
    if (!sfxEnabled || isAdminRoute) return;

    const unlockAudioCtx = () => {
      const ctx = getAudioCtx();
      if (ctx && ctx.state === "running") {
        window.removeEventListener("pointerdown", unlockAudioCtx, true);
        window.removeEventListener("keydown", unlockAudioCtx, true);
      }
    };

    window.addEventListener("pointerdown", unlockAudioCtx, true);
    window.addEventListener("keydown", unlockAudioCtx, true);

    return () => {
      window.removeEventListener("pointerdown", unlockAudioCtx, true);
      window.removeEventListener("keydown", unlockAudioCtx, true);
    };
  }, [sfxEnabled, isAdminRoute, getAudioCtx]);

  // Clean up audio only when the root provider itself unmounts
  useEffect(() => {
    return () => {
      if (bgmRef.current) {
        bgmRef.current.pause();
        bgmRef.current = null;
        bgmSrcRef.current = "";
      }
    };
  }, []);

  const playHover = useCallback(() => {
    if (!sfxEnabled || isAdminRoute) return;
    if (sfxHoverUrl) {
      const audio = new Audio(sfxHoverUrl);
      audio.volume = 0.25;
      audio.play().catch(() => {});
      return;
    }
    const ctx = getAudioCtx();
    if (ctx && ctx.state === "running") {
      playSynthBlip(ctx, 520, 680, 0.045, 0.035);
    }
  }, [sfxEnabled, isAdminRoute, sfxHoverUrl, getAudioCtx]);

  const playClick = useCallback(() => {
    if (!sfxEnabled || isAdminRoute) return;
    if (sfxClickUrl) {
      const audio = new Audio(sfxClickUrl);
      audio.volume = 0.35;
      audio.play().catch(() => {});
      return;
    }
    const ctx = getAudioCtx();
    if (ctx) playSynthBlip(ctx, 740, 320, 0.07, 0.055);
  }, [sfxEnabled, isAdminRoute, sfxClickUrl, getAudioCtx]);

  const toggleSfx = useCallback(() => {
    const next = !sfxEnabled;
    setSfxOverride({ forDefault: sfxDefaultOn, value: next });
    if (next) {
      const ctx = getAudioCtx();
      if (ctx) playSynthBlip(ctx, 440, 880, 0.08, 0.05);
    }
  }, [sfxEnabled, sfxDefaultOn, getAudioCtx]);

  const toggleCrt = useCallback(() => {
    setCrtOverride({ forDefault: crtDefaultOn, value: !crtEnabled });
  }, [crtDefaultOn, crtEnabled]);

  const toggleBgm = useCallback(() => {
    if (!bgmUrl) return;
    const next = !bgmEnabled;
    setBgmOverride({ forDefault: bgmDefaultOn, value: next });
    if (next) {
      const audio = ensureBgmAudio(bgmUrl);
      audio?.play().catch(() => {});
    } else {
      bgmRef.current?.pause();
    }
  }, [bgmUrl, bgmEnabled, bgmDefaultOn, ensureBgmAudio]);

  const hasBgm = Boolean(bgmUrl);
  const bgmPlaying = hasBgm && bgmEnabled;

  return (
    <RetroContext.Provider
      value={{
        sfxEnabled,
        crtEnabled,
        bgmPlaying,
        hasBgm,
        toggleSfx,
        toggleCrt,
        toggleBgm,
        playHover,
        playClick,
      }}
    >
      <div
        className={
          !isAdminRoute && crtEnabled
            ? "crt-scanlines min-h-screen"
            : "min-h-screen"
        }
      >
        <Suspense fallback={null}>
          <RetroRouteSync onAdminChange={setRouteIsAdmin} />
        </Suspense>
        {children}

        {/* Floating Retro Audio & Display Toggle (public routes only) */}
        {!isAdminRoute && (
          <div
            className="fixed bottom-4 right-4 z-50 flex items-center gap-2"
            aria-label="Retro display and audio controls"
          >
            {hasBgm && (
              <button
                type="button"
                data-bgm-toggle
                onClick={toggleBgm}
                className={`pixel-btn px-3 py-2 font-pixel-alt text-xs uppercase ${
                  bgmPlaying
                    ? "border-[#2CE8A2] text-[#2CE8A2]"
                    : "text-[#98A2BD]"
                }`}
                title="Toggle Background Music"
              >
                <Music className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">
                  BGM:{bgmPlaying ? "ON" : "OFF"}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={toggleSfx}
              className={`pixel-btn px-3 py-2 font-pixel-alt text-xs uppercase ${
                sfxEnabled
                  ? "border-[#FFB800] text-[#FFB800]"
                  : "text-[#98A2BD]"
              }`}
              title="Toggle 8-Bit Sound Effects"
            >
              {sfxEnabled ? (
                <Volume2 className="h-3.5 w-3.5" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
              <span className="hidden sm:inline">
                SFX:{sfxEnabled ? "ON" : "OFF"}
              </span>
            </button>

            <button
              type="button"
              onClick={toggleCrt}
              className={`pixel-btn px-3 py-2 font-pixel-alt text-xs uppercase ${
                crtEnabled
                  ? "border-[#2CE8A2] text-[#2CE8A2]"
                  : "text-[#98A2BD]"
              }`}
              title="Toggle CRT Scanline Effect"
            >
              <Tv className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">
                CRT:{crtEnabled ? "ON" : "OFF"}
              </span>
            </button>
          </div>
        )}
      </div>
    </RetroContext.Provider>
  );
}
