"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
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
  sfxEnabled: false,
  crtEnabled: false,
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
}

export function RetroProvider({
  children,
  bgmUrl = "",
  sfxHoverUrl = "",
  sfxClickUrl = "",
}: RetroProviderProps) {
  const [sfxEnabled, setSfxEnabled] = useState(false);
  const [crtEnabled, setCrtEnabled] = useState(false);
  const [bgmPlaying, setBgmPlaying] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const bgmRef = useRef<HTMLAudioElement | null>(null);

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

  const playHover = useCallback(() => {
    if (!sfxEnabled) return;
    if (sfxHoverUrl) {
      const audio = new Audio(sfxHoverUrl);
      audio.volume = 0.25;
      audio.play().catch(() => {});
      return;
    }
    const ctx = getAudioCtx();
    if (ctx) playSynthBlip(ctx, 520, 680, 0.045, 0.035);
  }, [sfxEnabled, sfxHoverUrl, getAudioCtx]);

  const playClick = useCallback(() => {
    if (!sfxEnabled) return;
    if (sfxClickUrl) {
      const audio = new Audio(sfxClickUrl);
      audio.volume = 0.35;
      audio.play().catch(() => {});
      return;
    }
    const ctx = getAudioCtx();
    if (ctx) playSynthBlip(ctx, 740, 320, 0.07, 0.055);
  }, [sfxEnabled, sfxClickUrl, getAudioCtx]);

  const toggleSfx = useCallback(() => {
    setSfxEnabled((prev) => {
      const next = !prev;
      if (next) {
        const ctx = getAudioCtx();
        if (ctx) playSynthBlip(ctx, 440, 880, 0.08, 0.05);
      }
      return next;
    });
  }, [getAudioCtx]);

  const toggleCrt = useCallback(() => {
    setCrtEnabled((prev) => !prev);
  }, []);

  const toggleBgm = useCallback(() => {
    if (!bgmUrl) return;
    if (!bgmRef.current) {
      const audio = new Audio(bgmUrl);
      audio.loop = true;
      audio.volume = 0.25;
      bgmRef.current = audio;
    }
    if (bgmPlaying) {
      bgmRef.current.pause();
      setBgmPlaying(false);
    } else {
      bgmRef.current
        .play()
        .then(() => setBgmPlaying(true))
        .catch(() => setBgmPlaying(false));
    }
  }, [bgmUrl, bgmPlaying]);

  useEffect(() => {
    return () => {
      if (bgmRef.current) {
        bgmRef.current.pause();
        bgmRef.current = null;
      }
    };
  }, []);

  return (
    <RetroContext.Provider
      value={{
        sfxEnabled,
        crtEnabled,
        bgmPlaying,
        hasBgm: Boolean(bgmUrl),
        toggleSfx,
        toggleCrt,
        toggleBgm,
        playHover,
        playClick,
      }}
    >
      <div className={crtEnabled ? "crt-scanlines min-h-screen" : "min-h-screen"}>
        {children}

        {/* Floating Retro Audio & Display Toggle */}
        <div
          className="fixed bottom-4 right-4 z-50 flex items-center gap-2"
          aria-label="Retro display and audio controls"
        >
          {Boolean(bgmUrl) && (
            <button
              type="button"
              onClick={toggleBgm}
              className={`pixel-btn px-3 py-2 font-pixel-alt text-xs uppercase ${
                bgmPlaying ? "border-[#2CE8A2] text-[#2CE8A2]" : "text-[#98A2BD]"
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
              sfxEnabled ? "border-[#FFB800] text-[#FFB800]" : "text-[#98A2BD]"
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
              crtEnabled ? "border-[#2CE8A2] text-[#2CE8A2]" : "text-[#98A2BD]"
            }`}
            title="Toggle CRT Scanline Effect"
          >
            <Tv className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">
              CRT:{crtEnabled ? "ON" : "OFF"}
            </span>
          </button>
        </div>
      </div>
    </RetroContext.Provider>
  );
}
